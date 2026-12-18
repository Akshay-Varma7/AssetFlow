import express from 'express';
import { createCategory, deleteCategory, getCategories, } from '../controllers/category.js';
import { accessMW, authMW } from '../middlewares/authMW.js';
const router = express.Router();
router.use(authMW);
router.use(accessMW('Admin'));
router.get('/', getCategories);
router.post('/', createCategory);
router.delete('/:id', deleteCategory);
export default router;
//# sourceMappingURL=category.js.map