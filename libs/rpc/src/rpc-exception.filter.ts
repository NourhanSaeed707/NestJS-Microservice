import { Catch } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Response } from 'express';
import { RpcErrorPayload } from './rpc.types';

// This filter runs -> inside microservices process
// This is decorator that tells NestJS that this class is an exception filter that responsible for handling and catching all errors
@Catch()
export class RpcAllExceptionFilter extends BaseRpcExceptionFilter {
  // BaseRpcExceptionFilter: NestJS built-in base class exception filter for RPC exceptions.
  // RpcException: NestJS exception class used to throw errors in microservices.
  catch(exception: any, host: any) {
    // host: Contains information about the excecution context of where the error happened.
    if (exception instanceof RpcException) {
      return super.catch(exception, host);
    }
    const status = exception?.status || 400;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse() as Response;
    if (status === 400) {
      const payload: RpcErrorPayload = {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: exception.details,
      };
      return super.catch(new RpcException(payload), host);
    }
    const payload: RpcErrorPayload = {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Internal server error',
      details: exception.stack,
    };
    return super.catch(new RpcException(payload), host);
  }
}
