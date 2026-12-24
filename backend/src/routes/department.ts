import type { Request, Response } from 'express';
import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';

import express from 'express';
import { accessMW, authMW } from '../middlewares/authMW.js';

const getDepartments = async (_req: Request, res: Response) => {
  const departments = await db.orm.public.Department.include('head').all();
  res.status(200).json(departments);
};

const createDepartment = async (req: Request, res: Response) => {
  const { department_name, headId, parent_deptId } = req.body;
  const department = await db.orm.public.Department.create({
    department_name,
    headId,
    parent_deptId: parent_deptId ?? null,
  });
  res.status(200).json({ message: 'successfully added department', department });
};

const renameDepartment = async (req: Request, res: Response) => {
  const deptId = Number(req.params.id);
  if (Number.isNaN(deptId)) {
    throw new ApiError(400, 'Invalid department ID');
  }

  const { newDeptName } = req.body;
  const result = await db.orm.public.Department.where({ id: deptId }).updateFirst({
    department_name: newDeptName,
  });
  res.status(200).json({ message: 'successfully renamed department', result });
};

const deleteDepartment = async (req: Request, res: Response) => {
  const deptId = Number(req.params.id);
  if (Number.isNaN(deptId)) {
    throw new ApiError(400, 'Invalid department ID');
  }

  const result = await db.orm.public.Department.where({ id: deptId }).deleteFirst();
  res.status(200).json({ message: 'successfully deleted department', result });
};

const router = express.Router();

router.use(authMW);
router.use(accessMW('Admin'));

router.get('/', getDepartments);
router.post('/', createDepartment);
router.put('/:id', renameDepartment);
router.delete('/:id', deleteDepartment);

export default router;
