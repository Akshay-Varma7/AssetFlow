import { SqlConnectionError, SqlQueryError } from '@prisma/orm-family-sql/errors';
export class ApiError extends Error {
    statusCode;
    isOperational;
    constructor(statusCode, message, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
    }
}
const SQL_ERROR_MAP = {
    '23505': { statusCode: 409, message: 'Resource already exists' },
    '23502': { statusCode: 400, message: 'Missing required field' },
    '23514': { statusCode: 400, message: 'Value violates a constraint' },
    '22P02': { statusCode: 400, message: 'Invalid input format' },
    '22003': { statusCode: 400, message: 'Numeric value out of range' },
};
const BODY_PARSER_ERROR_MAP = {
    'entity.parse.failed': { statusCode: 400, message: 'Invalid JSON in request body' },
    'entity.too.large': { statusCode: 413, message: 'Request body is too large' },
};
function getBodyParserErrorType(err) {
    if (typeof err === 'object' &&
        err !== null &&
        'type' in err &&
        typeof err.type === 'string') {
        return err.type;
    }
    return undefined;
}
export const errorMW = (err, _req, res, next) => {
    if (res.headersSent) {
        next(err);
        return;
    }
    if (err instanceof ApiError) {
        res.status(err.statusCode).json({
            message: err.message,
            isOperational: err.isOperational,
        });
        return;
    }
    const bodyParserType = getBodyParserErrorType(err);
    const bodyParserError = bodyParserType
        ? BODY_PARSER_ERROR_MAP[bodyParserType]
        : undefined;
    if (bodyParserError) {
        res.status(bodyParserError.statusCode).json({
            message: bodyParserError.message,
            isOperational: true,
        });
        return;
    }
    if (SqlQueryError.is(err)) {
        if (err.sqlState === '23503') {
            const isStillReferenced = err.detail?.includes('still referenced') ?? false;
            res.status(isStillReferenced ? 409 : 400).json({
                message: isStillReferenced
                    ? 'Resource is still referenced by another record'
                    : 'Referenced resource does not exist',
                isOperational: true,
            });
            return;
        }
        const mapped = err.sqlState ? SQL_ERROR_MAP[err.sqlState] : undefined;
        if (mapped) {
            res.status(mapped.statusCode).json({
                message: mapped.message,
                isOperational: true,
            });
            return;
        }
    }
    if (SqlConnectionError.is(err)) {
        console.error(err);
        res.status(503).json({
            message: 'Database is temporarily unavailable',
            isOperational: false,
        });
        return;
    }
    console.error(err);
    res.status(500).json({
        message: 'Internal server error',
        isOperational: false,
    });
};
//# sourceMappingURL=errorMW.js.map