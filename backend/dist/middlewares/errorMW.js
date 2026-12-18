export class ApiError extends Error {
    statusCode;
    isOperational;
    constructor(statusCode, message, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
    }
}
export const errorMW = (err, _req, res, _next) => {
    if (err instanceof ApiError) {
        res.status(err.statusCode).json({
            message: err.message,
            isOperational: err.isOperational,
        });
        return;
    }
    if (typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === '23505') {
        res.status(409).json({
            message: 'Resource already exists',
            isOperational: true,
        });
        return;
    }
    const message = err instanceof Error ? err.message : 'Internal server error';
    res.status(500).json({ message });
};
//# sourceMappingURL=errorMW.js.map