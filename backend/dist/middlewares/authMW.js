import jwt from "jsonwebtoken";
import { asyncHandler } from "../helper/asyncHandler.js";
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
}
export const authMW = asyncHandler((req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        return res.status(401).json({ message: "UnAuthorized", isOperational: true });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded) {
        return res.status(403).json({ message: "Invalid Token", isOperational: true });
    }
    req.user = decoded;
    next();
});
//# sourceMappingURL=authMW.js.map