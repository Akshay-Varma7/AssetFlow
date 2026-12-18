import type { Request, Response } from 'express';
import { db } from '../prisma/db.js';

export const getAssets = async (_req: Request, res: Response) => {
  const assets = await db.orm.public.Asset.all();
  res.status(200).json(assets);
};

export const createAsset = async (req: Request, res: Response) => {
  const { name, categoryId } = req.body;
  const asset = await db.orm.public.Asset.create({ name, categoryId });
  res.status(200).json({ message: 'successfully added asset', asset });
};
