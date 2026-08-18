import type { AuthRequest ,Role } from "../types/index.js";
import type { Response ,NextFunction } from "express";
import { ApiError } from "../helper/ApiError.js";

//in router
export const accessMW = (...allowedRoles : Role[])=>{
    return (req: AuthRequest,res: Response,next: NextFunction)=>{
        //if req.user any ts <-> undefined  then cant .roles
        if (!req.user) {
            throw new ApiError(401, "Unauthorized");
        }
        if (!req.user.roles) {
            throw new ApiError(403, "No roles assigned");
        }

        //here if some miss then err in runtime if not ts-crash
        const hasPermission = allowedRoles.some(role => req.user?.roles.includes(role));//true even if one among allowed in user.roles

        if(!hasPermission){
            return res.status(403).json({
                message: "insufficient permissions",
                required: allowedRoles,
                found: req.user.roles
            });
        }

        next();
    }
}