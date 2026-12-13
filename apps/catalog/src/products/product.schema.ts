import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

// This tells typescript This is a product retrieved from MongoDB and it also has Mangoose document methods.
export type ProductDocument = HydratedDocument<Product>;

export type ProductStatus = 'DRAFT' | 'ACTIVE';

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({
    type: String,
    required: true,
    enum: ['DRAFT', 'ACTIVE'],
    default: 'DRAFT',
  })
  status: ProductStatus;

  @Prop({ required: false })
  imageUrl?: string;

  @Prop({ required: true })
  createdByClerkUserId?: string;
}

// This convert your Product class into Mongoose Schema.
export const ProductSchema = SchemaFactory.createForClass(Product);
