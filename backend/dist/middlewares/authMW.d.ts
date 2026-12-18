import type { NextFunction, Request, Response } from 'express';
import type { Role } from '../types.js';
export declare const authMW: (req: Request, res: Response, next: NextFunction) => void;
export declare const accessMW: (...allowedRoles: Role[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=authMW.d.ts.map