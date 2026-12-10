import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CatalogController } from './catalog.controller.js';
import { CatalogService } from './catalog.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './products/product.schema.js';
import { ProductController } from './products/product.controller.js';
import { ProductService } from './products/products.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ // This allows my aoo to read a environment variables from .evn file.
      isGlobal: true, // This means you don't need to import @ConfigModule into every other module to use its config functionality.
    }),
    MongooseModule.forRoot(process.env.MONGO_URI_CATALOG as string), // it connect my catalog microservice to mongoose.
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]), // it tells i want to use product model in catalog module.
  ],
  controllers: [CatalogController, ProductController],
  providers: [CatalogService, ProductService],
})
export class CatalogModule {}
