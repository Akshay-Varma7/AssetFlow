export const ValidateRequest = (schemas) => {
    return async (req, res, next) => {
        const errors = [];
        if (schemas.body) {
            const result = await schemas.body.safeParseAsync(req.body);
            if (!result.success) {
                errors.push(...result.error.issues.map((e) => ({
                    location: 'body',
                    field: e.path.join('.'),
                    message: e.message,
                })));
            }
            else {
                req.body = result.data;
            }
        }
        if (schemas.params) {
            const result = await schemas.params.safeParseAsync(req.params);
            if (!result.success) {
                errors.push(...result.error.issues.map((e) => ({
                    location: 'params',
                    field: e.path.join('.'),
                    message: e.message,
                })));
            }
            else {
                req.params = result.data;
            }
        }
        if (errors.length > 0) {
            res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors,
            });
            return;
        }
        next();
    };
};
//# sourceMappingURL=validateMW.js.map