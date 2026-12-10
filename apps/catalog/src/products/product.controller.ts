import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateProductDto, GetProductByIdDto } from './product.dto.js';
import { ProductService } from './products.service.js';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  //@Payload(): tells NestJS take the data sent in the incoming message and put it in this parameter.
  @MessagePattern('product.create')
  create(@Payload() payload: CreateProductDto) {
    return this.productService.createNewProduct({
      ...payload,
      createdByClerkUserId: payload.createdByClerkUserId!,
    });
  }

  @MessagePattern('product.list')
  list() {
    return this.productService.listProducts();
  }

  @MessagePattern('product.getById')
  getById(@Payload() payload: GetProductByIdDto) {
    return this.productService.getProductById(payload);
  }
}
