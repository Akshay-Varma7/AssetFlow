import { ApiError } from "../helper/ApiError.js";
export const accessMW = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            throw new ApiError(401, "Unauthorized");
        }
        if (!req.user.roles) {
            throw new ApiError(403, "No roles assigned");
        }
        const hasPermission = allowedRoles.some(role => req.user?.roles.includes(role));
        if (!hasPermission) {
            return res.status(403).json({
                message: "insufficient permissions",
                required: allowedRoles,
                found: req.user.roles
            });
        }
        next();
    };
};
//# sourceMappingURL=roleAccessMW.js.map