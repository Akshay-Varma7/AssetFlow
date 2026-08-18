import { Prisma } from "../config/prisma";
import { Asset as AssetT } from "../generated/prisma/client";
export const Asset = {
    getAssetS: async () => {
        const result = await Prisma.Asset.findMany({});
        return result;
    },
    createAssetS: async (details) => {
        const result = await Prisma.Asset.create({
            data: {
                name: details.name,
                categoryId: details.categoryId,
            },
        });
        return result;
    },
};
//# sourceMappingURL=Asset.js.map