import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from '../../generated/prisma/enums.js';

export interface AuthenticatedUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  role: Role;
  managedDivisionId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const request = ctx.switchToHttp().getRequest<{ user: AuthenticatedUser }>();
    return request.user;
  },
);