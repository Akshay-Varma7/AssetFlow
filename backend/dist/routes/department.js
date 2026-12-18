import express from 'express';
import { createDepartment, deleteDepartment, getDepartments, renameDepartment, } from '../controllers/department.js';
import { accessMW, authMW } from '../middlewares/authMW.js';
const router = express.Router();
router.use(authMW);
router.use(accessMW('Admin'));
router.get('/', getDepartments);
router.post('/', createDepartment);
router.put('/:id', renameDepartment);
router.delete('/:id', deleteDepartment);
export default router;
//# sourceMappingURL=department.js.map