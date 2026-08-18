//use try catch here only if want custom errors and this wld bubble up-?
import jwt from "jsonwebtoken";//sign,verify,decode
import b from "bcrypt";
import { asyncHandler } from "../helper/asyncHandler.js";
import { User } from "../services/index.js";
import type { JwtPayload } from "../types/index.js";

const JWT_SECRET = process.env.JWT_SECRET;//pattern to not hide as string
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
}
//signup username email and pswd but for 

export const signup = asyncHandler(async (req,res)=>{
    // TODO: zod validn + hash pswd ->with status codes
   const {username,password,email} = req.body;
   const hashPswd = await b.hash(password,5);

   const result = await User.signupS(username,hashPswd,email);

   res.status(200).json({
     message: "user signed up!",
     result
   })
})

export const signin = asyncHandler(async (req,res)=>{
    const {username,password} = req.body;
    //check in db
    const userExist = await  User.existS(username);//record or null

    if(userExist){
        const isMatch = await b.compare(password,userExist.password);
        if(isMatch){
            const payload : JwtPayload = {
                username : username,
                roles: userExist.roles,
                userId: userExist.id
            }
            const token = jwt.sign(payload,JWT_SECRET,{ expiresIn: "15m" });//access token+ more???

            res.cookie("token",token,{maxAge:15*60*1000});//in this case same as token span+ 3more??

            res.json({message:"login successful"});
        }else{
            res.json({message:"wrong password"});
        }
    }else{
        res.json({
            message: "user dne!"
        })
    }
})