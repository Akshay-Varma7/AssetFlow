//Factory Pattern {body : schemas}
import type e = require("express");

//our error: location,error,field
import type { Request , Response , NextFunction } from "express";
import  { ZodError } from "zod";
import type { AnyZodObject } from "zod/v3";

interface ValidationSchemas {
    body?: AnyZodObject;//any zod schema
    params?: AnyZodObject;
}

export const ValidateRequest = (schemas: ValidationSchemas) => {//ip ok ,return ntg
    return async (req:Request,res:Response,next:NextFunction) => {
        const errors: { location: string; message: string; field: string }[] = [];

        // try{
        //req.body
        if(schemas.body){
            const result = await schemas.body.safeParseAsync(req.body);//success,data,error-{issues: [{message,path[]}]}
            //zodobj.safeParseAsync-then await vs safeParse
            console.log(result);
            if(!result.success){//false//...[1,2]== 1,2
                errors.push(...result.error.issues.map(e => ({//=>{} doesnt return obj-like defn
                    location: 'body',
                    field: e.path.join('.'),//['user', 'email'].join('.') = "user.email"
                    message: e.message
                })))//arr.push(4, 5, 6);//map returns array updating every n with return value
            }else{
                req.body = result.data;
                //as raw vs result.data
                //has- Data Transformation "25" if no then to 25,Default Values in zod schema if empty,Type Safety (TypeScript) req.body no longer any,Removing Extra Fields (Strict Mode)
            }
        }

        //req.params
        if (schemas.params) {
            const result = await schemas.params.safeParseAsync(req.params);
            if (!result.success) {
                errors.push(...result.error.errors.map((e) => ({
                    location: 'params',
                    field: e.path.join('.'),
                    message: e.message,
                })));
            } else {
                req.params = result.data as any;
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors,
            });
        }

        next();

        // }catch(err){
        //     //particularly zod
        //     if(err instanceof ZodError){//instanceOf for obj from class
        //         return res.status(400).json({
        //             message: 'Validation failed',
        //             errors: err.errors.map(e => ({
        //             field: e.path.join('.'),
        //             message: e.message
        //         }))
        //     }
        // }

    };
}
//ts errors just as red lines
//{ [key: string]: any } = ts syntax