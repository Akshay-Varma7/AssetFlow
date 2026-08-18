export declare class ApiError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(status: number, msg: string, isOperational?: boolean);
}
//# sourceMappingURL=ApiError.d.ts.map