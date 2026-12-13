import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, HydrateOptions } from 'mongoose';

export type MediaDocument = HydratedDocument<Media>;

//timestamps: true -> option tells Mongoose to automatically add two fields to every document:
// createdAt: When the document was created.
// updatedAt: When the document was last updated
@Schema({ timestamps: true })
export class Media {
  @Prop({ required: true })
  url: string;

  @Prop({ required: true, unique: true, index: true })
  publicId: string;

  @Prop({ required: true, index: true })
  uploadByUserId: string;

  // index: true -> it tells mongoodb to create index on this colume.
  @Prop({ required: false, index: true })
  productId?: string;
}

export const MediaSchema = SchemaFactory.createForClass(Media);
