import type { Request } from "express";
import type { JwtPayload } from "../types/index.js";
export interface AuthRequest extends Request {
    user?: JwtPayload;
}
//# sourceMappingURL=expressTypes.d.ts.map