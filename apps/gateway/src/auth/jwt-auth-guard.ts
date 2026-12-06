import {
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from './auth.service.js';
import { UserService } from '../users/users.service.js';
import { IS_PUBLIC_KEY } from './public.decorator.js';
import { REQUIRED_ROLE_KEY } from './admin.decorator.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // if the handler is marked as public, allow access
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }
    const req = context.switchToHttp().getRequest() as any;
    const authorization = req.headers['authorization'];
    if (!authorization || typeof authorization !== 'string') {
      throw new UnauthorizedException('Missing authorization header');
    }
    //extract token from bearer token
    const token = authorization.startsWith('Bearer ')
      ? authorization.slice('Bearer '.length).trim()
      : '';
    if (!token) {
      throw new UnauthorizedException('Misssing token');
    }
    // verify the token
    const identifyAuthUser =
      await this.authService.verifyAndBuildContext(token);
    const dbUser = await this.userService.upsertAuthUser({
      clerkUserId: identifyAuthUser?.clerkUserId ?? '',
      name: identifyAuthUser?.name ?? '',
      email: identifyAuthUser?.email ?? '',
    });
    const user = {
      ...identifyAuthUser,
      role: dbUser?.role ?? 'user',
    };
    // attach user so controllers can read it via @currentUser() decorator
    req.user = user;
    const requiredRole = this.reflector.getAllAndOverride<string>(REQUIRED_ROLE_KEY, [
      context.getHandler(), context.getClass()
    ]);
    if(requiredRole === 'admin'&& user.role !== 'admin') {
      throw new ForbiddenException('Admin access required');
  }
}
