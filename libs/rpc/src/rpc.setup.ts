import { INestMicroservice, ValidationPipe } from '@nestjs/common';
import { RpcAllExceptionFilter } from './rpc-exception.filter.js';

// This job is to apply the same validation rules and error-handling logic to every microservice instead of writing them repeatedly.
export function applyToMicroserviceLayer(app: INestMicroservice) {
    //INestMicroservice: is a TypeScript interface that  defines the structure and methods available on NestJS microservice instance.
  app.useGlobalPipes( // This tells NestJs to validate incoming requests automatically using the ValidationPipe class.
    new ValidationPipe({
      whitelist: true, // Remove properties that aren't defined in the DTO.
      forbidNonWhitelisted: true, //Instead of removing unknown properties, rejects the request with an error.
      transform: true, // Automatically transform payloads to be objects typed according to their DTO classes.
    }),
  );

  app.useGlobalFilters(new RpcAllExceptionFilter());
}
