import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';
interface ValidationSchemas {
    body?: ZodType;
    params?: ZodType;
}
export declare const ValidateRequest: (schemas: ValidationSchemas) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=validateMW.d.ts.map