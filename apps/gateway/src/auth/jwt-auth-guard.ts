import {
  CanActivate,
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
      throw new UnauthorizedException('Missing token');
    }
    // verify the token
    const identifyAuthUser = await this.authService.verifyAndBuildContext(token);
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
    //we use Reflactor to check whether the route or controller has role metadata attached to it.
    const requiredRole = this.reflector.getAllAndOverride<string>(REQUIRED_ROLE_KEY, [
      context.getHandler(), context.getClass()
    ]);
    if(requiredRole === 'admin'&& user.role !== 'admin') {
      throw new ForbiddenException('Admin access required');
    }
    return true;
  }
}

// CanActivate: Interface that tells NestJS that this class is guard.
// ExecutionContext: Gives us information about the currect requrest, such as the controller, the handler, and the request object.
// ForbiddenException: Return a 403 when the user doesn't have permission to access a resource.
// Injectable: Decorator makes this class available for dependency injection. 
// UnauthorizedException: Returns HTTP 401 when authentication fails.
// Reflector: reads metadata that attached to controller or routes by decorators. In this case, it reads the @Public() decorator to determine if the route is public or not.
// getHandler(): Gets the current route method.
// getClass(): Gets the controller class.
// getAllAndOverride(): Looks for metadata on the route first, then the controller. we use to apply @Public decorator to either the route or the controller. If the route has @Public, it will override the controller's metadata. If neither has @Public, it will return undefined.
// switchToHttp(): Tells NestJS that we handling a HTTP request. We can also handle WebSocket or RPC requests, but we are only handling HTTP requests in this project.
// getRequest(): Gets the actual request object.
// as: any: Tells TypeScript not to check the request's specific type.
