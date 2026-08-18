export class ApiError extends Error {
    statusCode;
    isOperational;
    constructor(status, msg, isOperational = true) {
        super(msg);
        this.statusCode = status;
        this.isOperational = isOperational;
    }
}
//# sourceMappingURL=ApiError.js.map