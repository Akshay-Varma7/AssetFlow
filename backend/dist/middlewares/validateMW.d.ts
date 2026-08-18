import type { Request, Response, NextFunction } from "express";
import type { AnyZodObject } from "zod/v3";
interface ValidationSchemas {
    body?: AnyZodObject;
    params?: AnyZodObject;
}
export declare const ValidateRequest: (schemas: ValidationSchemas) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=validateMW.d.ts.map