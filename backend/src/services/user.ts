import { Prisma } from "../config/prisma.js";

export const User = {

    signupS : async (username: string,hashPswd: string,email: string)=>{
        const result = await Prisma.user.create({
            data: {
                username: username,
                email: email,
                password: hashPswd
            }
        })
        return result;
    },
    existS :async (username: string)=>{                 
        const result = Prisma.user.findUnique({
            where: {
                username
            }
        })
        return result;
    }

}
