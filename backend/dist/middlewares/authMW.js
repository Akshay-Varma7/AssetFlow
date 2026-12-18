import jwt from 'jsonwebtoken';
import { ApiError } from './errorMW.js';
const JWT_SECRET = process.env['JWT_SECRET'];
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
}
export const authMW = (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        res.status(401).json({ message: 'UnAuthorized', isOperational: true });
        return;
    }
    try {
        req.user = jwt.verify(token, JWT_SECRET);
    }
    catch {
        res.status(403).json({ message: 'Invalid Token', isOperational: true });
        return;
    }
    next();
};
export const accessMW = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            throw new ApiError(401, 'Unauthorized');
        }
        if (!req.user.roles) {
            throw new ApiError(403, 'No roles assigned');
        }
        const hasPermission = allowedRoles.some((role) => req.user?.roles.includes(role));
        if (!hasPermission) {
            res.status(403).json({
                message: 'insufficient permissions',
                required: allowedRoles,
                found: req.user.roles,
            });
            return;
        }
        next();
    };
};
//# sourceMappingURL=authMW.js.map