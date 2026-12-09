import { Catch } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Response } from 'express';
import { RpcErrorPayload } from './rpc.types';

// This is decorator that tells NestJS that this class is an exception filter that responsible for handling and catching all errors
@Catch()
export class RpcAllExceptionFilter extends BaseRpcExceptionFilter {
  // BaseRpcExceptionFilter: NestJS built-in base class exception filter for RPC exceptions.
  // RpcException: NestJS exception class used to throw errors in microservices.
  catch(exception: any, host: any) {
    // Here you can customize the error handling logic for all exceptions
    // For example, you can log the exception or modify the response
    if (exception instanceof RpcException) {
      return super.catch(exception, host);
    }
    const status = exception?.status || 500;
    const ctx = host.switchTpHttp();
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
