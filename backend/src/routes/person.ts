import type { Request, Response } from 'express';
import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';
import type { Role } from '../types.js';

import express from 'express';
import { accessMW, authMW } from '../middlewares/authMW.js';

const getPersons = async (_req: Request, res: Response) => {
  const users = await db.orm.public.User.all();
  const safeUsers = users.map(({ password: _password, ...user }) => user);
  res.status(200).json(safeUsers);
};

const updatePersonRole = async (req: Request, res: Response) => {
  const personId = Number(req.params.id);
  if (Number.isNaN(personId)) {
    throw new ApiError(400, 'Invalid person ID');
  }

  const { newRole } = req.body as { newRole: Role };
  const result = await db.transaction(async (tx) => {
    const existing = await tx.orm.public.User.first({ id: personId });
    if (!existing) {
      return null;
    }
    if (existing.roles.includes(newRole)) {
      return existing;
    }
    return tx.orm.public.User.where({ id: personId }).updateFirst({
      roles: [...existing.roles, newRole],
    });
  });

  if (!result) {
    res.status(200).json({ message: "successfully updated person's role", result: null });
    return;
  }

  const { password: _password, ...safeUser } = result;
  res.status(200).json({
    message: "successfully updated person's role",
    result: safeUser,
  });
};

const router = express.Router();

router.use(authMW);

router.get('/', accessMW('Admin', 'Asset_Manager'), getPersons);

router.use(accessMW('Admin'));

router.put('/:id', updatePersonRole);

export default router;
