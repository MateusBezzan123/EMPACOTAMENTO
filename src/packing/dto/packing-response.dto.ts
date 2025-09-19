import { ApiProperty } from '@nestjs/swagger';

export class PackedBoxDto {
  @ApiProperty({ nullable: true })
  caixa_id: string | null;

  @ApiProperty({ type: [String] })
  produtos: string[];

  @ApiProperty({ required: false })
  observacao?: string;
}

export class PackedOrderDto {
  @ApiProperty()
  pedido_id: number;

  @ApiProperty({ type: [PackedBoxDto] })
  caixas: PackedBoxDto[];
}

export class PackingResponseDto {
  @ApiProperty({ type: [PackedOrderDto] })
  pedidos: PackedOrderDto[];
}