export interface Dimensions {
  altura: number;
  largura: number;
  comprimento: number;
}

export interface Product {
  produto_id: string;
  dimensoes: Dimensions;
}

export interface Order {
  pedido_id: number;
  produtos: Product[];
}

export interface PackingRequest {
  pedidos: Order[];
}

export interface PackedBox {
  caixa_id: string | null;
  produtos: string[];
  observacao?: string;
}

export interface PackedOrder {
  pedido_id: number;
  caixas: PackedBox[];
}

export interface PackingResponse {
  pedidos: PackedOrder[];
}