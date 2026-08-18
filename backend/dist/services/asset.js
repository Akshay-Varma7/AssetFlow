import { Prisma } from "../config/prisma.js";
export const Asset = {
    getAssetS: async () => {
        const result = await Prisma.asset.findMany({});
        return result;
    },
    createAssetS: async (details) => {
        const result = await Prisma.asset.create({
            data: {
                name: details.name,
                category: {
                    connect: {
                        id: details.categoryId
                    }
                }
            },
        });
        return result;
    },
};
//# sourceMappingURL=asset.js.map