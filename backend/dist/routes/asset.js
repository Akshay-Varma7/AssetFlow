import { db } from '../prisma/db.js';
import express from 'express';
import { accessMW, authMW } from '../middlewares/authMW.js';
const getAssets = async (_req, res) => {
    const assets = await db.orm.public.Asset.all();
    res.status(200).json(assets);
};
const createAsset = async (req, res) => {
    const { name, categoryId } = req.body;
    const asset = await db.orm.public.Asset.create({ name, categoryId });
    res.status(200).json({ message: 'successfully added asset', asset });
};
const router = express.Router();
router.use(authMW);
router.use(accessMW('Admin', 'Asset_Manager'));
router.get('/', getAssets);
router.post('/', createAsset);
export default router;
//# sourceMappingURL=asset.js.map