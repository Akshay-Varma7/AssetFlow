import type { ErrorRequestHandler } from 'express';
export declare class ApiError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(statusCode: number, message: string, isOperational?: boolean);
}
export declare const errorMW: ErrorRequestHandler;
//# sourceMappingURL=errorMW.d.ts.map