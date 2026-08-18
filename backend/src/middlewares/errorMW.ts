//no need to wrap this in asynchandler as this is the last none below
import type { AuthRequest } from "../types/index.js";
import type { Response , NextFunction ,ErrorRequestHandler } from "express";
// import { Error } from "express"; - direct Error is of js

//or errorMw : ErrorRequestHandler = ()=>{} //already defined but req.username error
export const errorMW = (err: Error,req: AuthRequest,res: Response,next: NextFunction): void=>{
    res.status(500).json({message: err.message || "error"});
    //dif and is operational?
}