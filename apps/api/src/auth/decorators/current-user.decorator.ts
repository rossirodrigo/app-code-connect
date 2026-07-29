import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { Request } from 'express';
import { PublicUser } from '../../users/user.entity';

interface RequestWithUser extends Request {
  user: PublicUser;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): PublicUser => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    return request.user;
  },
);
