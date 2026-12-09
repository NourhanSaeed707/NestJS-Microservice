import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product, ProductDocument } from './product.schema.js';
import { Model } from 'mongoose';
import {rpcBadRequest} from '../../../../libs/rpc/src/rpc.helpers.js';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async createNewProduct(input: {
    name: string,
    description: string,
    price: number,
    status?: string,
    imageUrl: string,
    createdByClerkUserId: string
  }) {
    if(!input.name || !input.description) {
        rpcBadRequest('name and description are required');

    }

  }
}
