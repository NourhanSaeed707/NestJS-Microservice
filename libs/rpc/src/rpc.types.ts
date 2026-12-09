
// This define the type of the errors that we alowed to send between microservice.
export type RpcErrorCode = 
|  'BAD_REQUEST'
|  'UNAUTHORIZED'
|  'FORBIDDEN'
|  'NOT_FOUND'
|  'INTERNAL_SERVER_ERROR'
|  'VALIDATION_ERROR';

// This define structure of the error object that we need.
export type RpcErrorPayload = {
  code: RpcErrorCode;
  message: string;
  details?: any;
};