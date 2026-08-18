import type { Asset as AssetT } from "../generated/prisma/client.js";
interface createAssetT {
    name: string;
    categoryId: number;
}
export declare const Asset: {
    getAssetS: () => Promise<AssetT[]>;
    createAssetS: (details: createAssetT) => Promise<AssetT | null>;
};
export {};
//# sourceMappingURL=asset.d.ts.map