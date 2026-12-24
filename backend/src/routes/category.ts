import type { Request, Response } from 'express';
import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';

import express from 'express';
import { accessMW, authMW } from '../middlewares/authMW.js';

const getCategories = async (_req: Request, res: Response) => {
  const categories = await db.orm.public.Category.all();
  res.status(200).json(categories);
};

const createCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  const category = await db.orm.public.Category.create({ name });
  res.status(200).json({ message: 'successfully added category', category });
};

const deleteCategory = async (req: Request, res: Response) => {
  const categoryId = Number(req.params.id);
  if (Number.isNaN(categoryId)) {
    throw new ApiError(400, 'Invalid category ID');
  }

  const result = await db.orm.public.Category.where({ id: categoryId }).deleteFirst();
  res.status(200).json({ message: 'successfully deleted category', result });
};

const router = express.Router();

router.use(authMW);
router.use(accessMW('Admin'));

router.get('/', getCategories);
router.post('/', createCategory);
router.delete('/:id', deleteCategory);

export default router;
