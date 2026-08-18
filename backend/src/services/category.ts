import { Prisma } from "../config/prisma.js";
import type {  Category as CategoryT  } from "../generated/prisma/client.js";

export const Category = {

    //func contract-return and input
    getCategoryS : async () : Promise<CategoryT[]> =>{//empty [] acceptable
        const result = await  Prisma.category.findMany({// or findMany()
            // include: {
            //     head: true
            // },
        })
        return result;
    },
    createCategoryS : async (category_name: string) : Promise<CategoryT | null> =>{
        const result = await  Prisma.category.create({
            data: {
               name: category_name
            },
        })
        return result;
    },
    deleteCategoryS : async (Id: number) : Promise<CategoryT | null> =>{
        const result = await Prisma.category.delete({
            where: {
                id: Id
            },
        })
        return result;
    },
}