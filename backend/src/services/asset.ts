//generated prisma client makes User to user + not types
import { Prisma } from "../config/prisma.js";
import type {  Asset as AssetT  } from "../generated/prisma/client.js";

interface createAssetT {
    name: string;
    categoryId: number;
}

export const Asset = {

    //func contract-return and input
    getAssetS : async () : Promise<AssetT[]> =>{//empty [] acceptable
        const result = await  Prisma.asset.findMany({// or findMany()
            // include: {
            //     head: true
            // },
        })
        return result;
    },
    createAssetS : async (details: createAssetT) : Promise<AssetT | null> =>{
        const result = await  Prisma.asset.create({
            data: {
               name: details.name,
               category: {
                    connect: {
                        id: details.categoryId
                    }
               }
            },
        })
        return result;
    },
    // deleteCategoryS : async (Id) : Promise<CategoryT | null> =>{
    //     const result = await Prisma.Category.delete({
    //         where: {
    //             id: Id
    //         },
    //     })
    //     return result;
    // },
}