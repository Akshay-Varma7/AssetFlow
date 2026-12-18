import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';
export const getCategories = async (_req, res) => {
    const categories = await db.orm.public.Category.all();
    res.status(200).json(categories);
};
export const createCategory = async (req, res) => {
    const { name } = req.body;
    const category = await db.orm.public.Category.create({ name });
    res.status(200).json({ message: 'successfully added category', category });
};
export const deleteCategory = async (req, res) => {
    const categoryId = Number(req.params.id);
    if (Number.isNaN(categoryId)) {
        throw new ApiError(400, 'Invalid category ID');
    }
    const result = await db.orm.public.Category.where({ id: categoryId }).deleteFirst();
    res.status(200).json({ message: 'successfully deleted category', result });
};
//# sourceMappingURL=category.js.map