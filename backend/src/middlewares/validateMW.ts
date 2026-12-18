import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';

interface ValidationSchemas {
  body?: ZodType;
  params?: ZodType;
}

interface ValidationErrorItem {
  location: 'body' | 'params';
  field: string;
  message: string;
}

export const ValidateRequest = (schemas: ValidationSchemas) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const errors: ValidationErrorItem[] = [];

    if (schemas.body) {
      const result = await schemas.body.safeParseAsync(req.body);
      if (!result.success) {
        errors.push(
          ...result.error.issues.map((e) => ({
            location: 'body' as const,
            field: e.path.join('.'),
            message: e.message,
          })),
        );
      } else {
        req.body = result.data;
      }
    }

    if (schemas.params) {
      const result = await schemas.params.safeParseAsync(req.params);
      if (!result.success) {
        errors.push(
          ...result.error.issues.map((e) => ({
            location: 'params' as const,
            field: e.path.join('.'),
            message: e.message,
          })),
        );
      } else {
        req.params = result.data as Request['params'];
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
