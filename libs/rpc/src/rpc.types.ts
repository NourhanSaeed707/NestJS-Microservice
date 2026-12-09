

export type RpcErrorCode = 
|  'BAD_REQUEST'
|  'UNAUTHORIZED'
|  'FORBIDDEN'
|  'NOT_FOUND'
|  'INTERNAL_SERVER_ERROR'
|  'VALIDATION_ERROR';

export type RpcErrorPayload = {
  code: RpcErrorCode;
  message: string;
  details?: any;
};