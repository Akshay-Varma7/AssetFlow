import type { Request, Response } from 'express';
import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';

export const getDepartments = async (_req: Request, res: Response) => {
  const departments = await db.orm.public.Department.include('head').all();
  res.status(200).json(departments);
};

export const createDepartment = async (req: Request, res: Response) => {
  const { department_name, headId, parent_deptId } = req.body;
  const department = await db.orm.public.Department.create({
    department_name,
    headId,
    parent_deptId: parent_deptId ?? null,
  });
  res.status(200).json({ message: 'successfully added department', department });
};

export const renameDepartment = async (req: Request, res: Response) => {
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

export const deleteDepartment = async (req: Request, res: Response) => {
  const deptId = Number(req.params.id);
  if (Number.isNaN(deptId)) {
    throw new ApiError(400, 'Invalid department ID');
  }

  const result = await db.orm.public.Department.where({ id: deptId }).deleteFirst();
  res.status(200).json({ message: 'successfully deleted department', result });
};
