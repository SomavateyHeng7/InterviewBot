import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SubscriptionPlan } from '@prisma/client';

export const RequiresPlan = (...plans: SubscriptionPlan[]) =>
  Reflect.metadata('requires_plan', plans);

@Injectable()
export class SubscriptionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.get<SubscriptionPlan[]>('requires_plan', context.getHandler());
    if (!required?.length) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!required.includes(user.subscriptionTier)) {
      throw new ForbiddenException({
        code: 'UPGRADE_REQUIRED',
        message: 'This feature requires a Pro or Enterprise subscription.',
      });
    }
    return true;
  }
}
