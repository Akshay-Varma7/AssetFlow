import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { JwtPayload, Role } from '../types.js';
import { ApiError } from './errorMW.js';

const JWT_SECRET = process.env['JWT_SECRET'];
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined');
}

export const authMW = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.token;

  if (!token) {
    res.status(401).json({ message: 'UnAuthorized', isOperational: true });
    return;
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    res.status(403).json({ message: 'Invalid Token', isOperational: true });
    return;
  }

  next();
};

export const accessMW = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }
    if (!req.user.roles) {
      throw new ApiError(403, 'No roles assigned');
    }

    const hasPermission = allowedRoles.some((role) =>
      req.user?.roles.includes(role),
    );

    if (!hasPermission) {
      res.status(403).json({
        message: 'insufficient permissions',
        required: allowedRoles,
        found: req.user.roles,
      });
      return;
    }

    next();
  };
};
