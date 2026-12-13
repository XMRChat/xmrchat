import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { PATRON_TOKEN_HEADER } from './patron-auth.guard';
import { PatronAuthService } from './patron-auth.service';

/**
 * Use this guard on public routes that behave differently for a logged in
 * patron. It sets request.patron when the patron token is valid and never
 * rejects the request, a missing or invalid token is treated as logged out.
 */
@Injectable()
export class OptionalPatronAuthGuard implements CanActivate {
  constructor(private patronAuthService: PatronAuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const token = request.headers?.[PATRON_TOKEN_HEADER];

    const patron = await this.patronAuthService.validatePatronToken(token);

    request.patron = patron ?? undefined;
    return true;
  }
}
