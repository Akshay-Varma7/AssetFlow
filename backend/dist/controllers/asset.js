import { asyncHandler } from "../helper/asyncHandler.js";
import { Asset } from "../services/index.js";
export const getAssetC = asyncHandler(async (req, res) => {
    const assets = await Asset.getAssetS();
    res.status(200).json(assets);
});
export const createAssetC = asyncHandler(async (req, res) => {
    const details = req.body;
    const asset = await Asset.createAssetS(details.name);
    res.status(200).json({ message: "successfully added asset", asset });
});
//# sourceMappingURL=asset.js.map