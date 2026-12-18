import type { Models } from './prisma/contract.d.js';

export type Role = Models.public_User['roles'][number];

export const ROLES = {
  Admin: 'Admin',
  Asset_Manager: 'Asset_Manager',
  Department_Head: 'Department_Head',
  Employee: 'Employee',
} as const satisfies Record<Role, Role>;

export interface JwtPayload {
  username: string;
  roles: readonly Role[];
  userId: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
