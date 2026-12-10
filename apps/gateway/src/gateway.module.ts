import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller.js';
import { GatewayService } from './gateway.service.js';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ProductsHttpController } from './products/products.controller.js';

@Module({
  imports: [
    // Load .env into process.env
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Connect out gateway to our mongo users.
    MongooseModule.forRoot(process.env.MONGO_URI_USERS as string),
    UsersModule,
    AuthModule,
    ClientsModule.register([
      {
        name: 'CATALOG_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL ?? "amqp://localhost:5672"],
          queue: process.env.CATALOG_QUEUE ?? 'catalog_queue',
          queueOptions: { durable: true }
        }
      },
      {
        name: 'MEDIA_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL ?? "amqp://localhost:5672"],
          queue: process.env.MEDIA_QUEUE ?? 'media_queue',
          queueOptions: { durable: true }
        }
      },
      {
        name: 'SEARCH_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL ?? "amqp://localhost:5672"],
          queue: process.env.SEARCH_QUEUE ?? 'search_queue',
          queueOptions: { durable: true }
        }
      }
    ])
  ],
  controllers: [GatewayController, ProductsHttpController],
  providers: [GatewayService],
})
export class GatewayModule { }
