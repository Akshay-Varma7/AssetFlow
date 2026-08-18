import type { AuthRequest, Role } from "../types/index.js";
import type { Response, NextFunction } from "express";
export declare const accessMW: (...allowedRoles: Role[]) => (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=roleAccessMW.d.ts.map