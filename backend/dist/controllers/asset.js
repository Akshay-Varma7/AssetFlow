import { db } from '../prisma/db.js';
export const getAssets = async (_req, res) => {
    const assets = await db.orm.public.Asset.all();
    res.status(200).json(assets);
};
export const createAsset = async (req, res) => {
    const { name, categoryId } = req.body;
    const asset = await db.orm.public.Asset.create({ name, categoryId });
    res.status(200).json({ message: 'successfully added asset', asset });
};
//# sourceMappingURL=asset.js.map