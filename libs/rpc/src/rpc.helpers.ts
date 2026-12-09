import { RpcErrorPayload } from "./rpc.types";
import { RpcException } from "@nestjs/microservices";
// in this file we throw the errors 

export function rpcBadRequest(message: string, details?: any): never { // never: because this function never returns, it always throws an error
    // we create the payload object with the error code, message and details
    const payload: RpcErrorPayload = { code: 'BAD_REQUEST', message, details };
    throw new RpcException(payload); // we throw NestJS RpcException with the payload object
}

export function rpcNotFound(message: string, details?: any): never {
    const payload: RpcErrorPayload = { code: 'NOT_FOUND', message, details };
    throw new RpcException(payload);
}

export function rpcForbidden(message: string, details?: any): never {
    const payload: RpcErrorPayload = { code: 'FORBIDDEN', message, details };
    throw new RpcException(payload);
}

export function rpcInternalServerError(message: string, details?: any): never {
    const payload: RpcErrorPayload = { code: 'INTERNAL_SERVER_ERROR', message, details };
    throw new RpcException(payload);
}

export function rpcValidationError(message: string, details?: any): never {
    const payload: RpcErrorPayload = { code: 'VALIDATION_ERROR', message, details };
    throw new RpcException(payload);
}

export function rpcUnauthorized(message: string, details?: any): never {
    const payload: RpcErrorPayload = { code: 'UNAUTHORIZED', message, details };
    throw new RpcException(payload);
}