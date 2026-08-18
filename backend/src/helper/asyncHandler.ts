import type { AuthRequest } from "../types/expressTypes.js";
import type { Response ,NextFunction , RequestHandler} from "express";

type AsyncHandlerFn = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => unknown | Promise<unknown>;//promise will eventually resolve to a value of an unspecified type that the function does not validate or define.
//unknown is a safe type counterpart to any
//unkown-when used for async defn and not direct async fn calls

export const asyncHandler = (fn: AsyncHandlerFn): AsyncHandlerFn => (req,res,next)=>{//return defn-//here return is this so type is infered
    //direct call with a call
    //in js ok if one arg not pass also
    Promise.resolve(fn(req,res,next)).catch(next);//to next err mw-global err mw
}
//why req handler or AsyncHandlerFn type here?
//The phrase "don't receive contextual types" refers to a specific situation in TypeScript where the compiler fails to infer the types of function parameters because the function is not in a direct "contextually typed position.