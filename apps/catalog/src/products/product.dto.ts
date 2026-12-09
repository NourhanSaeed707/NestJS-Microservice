import { IsNumber, IsOptional, IsString, Min } from "class-validator";
import { ProductStatus } from "./product.schema.js";


export class CreateProductDto {
    @IsString()
    name: string;

    @IsString()
    description: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsOptional()
    @IsString()
    status?: ProductStatus;
    imageUrl: string;
}