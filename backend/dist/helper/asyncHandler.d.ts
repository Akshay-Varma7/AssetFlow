import type { AuthRequest } from "../types/expressTypes.js";
import type { Response, NextFunction } from "express";
type AsyncHandlerFn = (req: AuthRequest, res: Response, next: NextFunction) => unknown | Promise<unknown>;
export declare const asyncHandler: (fn: AsyncHandlerFn) => AsyncHandlerFn;
export {};
//# sourceMappingURL=asyncHandler.d.ts.map