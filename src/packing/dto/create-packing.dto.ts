import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class DimensionsDto {
  @ApiProperty()
  @IsNumber()
  altura: number;

  @ApiProperty()
  @IsNumber()
  largura: number;

  @ApiProperty()
  @IsNumber()
  comprimento: number;
}

class ProductDto {
  @ApiProperty()
  @IsString()
  produto_id: string;

  @ApiProperty()
  @IsObject()
  @ValidateNested()
  @Type(() => DimensionsDto)
  dimensoes: DimensionsDto;
}

class OrderDto {
  @ApiProperty()
  @IsNumber()
  pedido_id: number;

  @ApiProperty({ type: [ProductDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  produtos: ProductDto[];
}

export class CreatePackingDto {
  @ApiProperty({ type: [OrderDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderDto)
  pedidos: OrderDto[];
}