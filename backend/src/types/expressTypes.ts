import type { Request, Response, NextFunction } from "express";
import type { Role } from "../types/index.js";
import type { JwtPayload } from "../types/index.js";

export interface AuthRequest extends Request {
    user?: JwtPayload//shld be ?-otherwise wont recognise as request handler hence not mount
}//shld it have roles: Role[] + userId: number ?

//export interface or type