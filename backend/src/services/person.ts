import { Prisma } from "../config/prisma.js";
import type { User } from "../generated/prisma/client.js";
import type { Role } from "../types/role.js";

export const Person = {
    getPersonS : async () : Promise<User[]> =>{//empty [] acceptable
        const result = await  Prisma.user.findMany({// or findMany()
        })
        return result;
    },
    updatePersonS : async (personId:number,newRole:Role) : Promise<User | null> =>{//tc: he has same role as new-client api
            const result = await  Prisma.user.update({
                where: {
                    id: personId
                },
                data: {
                    roles: {
                        push: newRole//a string->from that enum
                    }
                },
            })
        return result;
    },
}
