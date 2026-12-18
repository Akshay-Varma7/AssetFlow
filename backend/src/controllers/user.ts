import bcrypt from 'bcrypt';
import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../prisma/db.js';
import type { JwtPayload } from '../types.js';

const JWT_SECRET = process.env['JWT_SECRET'];
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined');
}

export const signup = async (req: Request, res: Response) => {
  const { username, password, email } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const created = await db.orm.public.User.create({
    username,
    email,
    password: hashedPassword,
  });
  const { password: _password, ...safeUser } = created;

  res.status(201).json({
    message: 'user signed up!',
    result: safeUser,
  });
};

export const signin = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await db.orm.public.User.first({ username });

  if (!user) {
    res.status(404).json({ message: 'user dne!' });
    return;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(401).json({ message: 'wrong password' });
    return;
  }

  const payload: JwtPayload = {
    username,
    roles: user.roles,
    userId: user.id,
  };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });

  res.cookie('token', token, {
    maxAge: 15 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
  });

  res.status(200).json({ message: 'login successful' });
};
