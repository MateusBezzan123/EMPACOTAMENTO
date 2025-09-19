import { Injectable } from '@nestjs/common';
import { 
  Dimensions, 
  Product, 
  Order, 
  PackingRequest, 
  PackedBox, 
  PackedOrder, 
  PackingResponse 
} from './interfaces/product.interface';

@Injectable()
export class PackingService {
  private readonly boxes = [
    { id: 'Caixa 1', dimensions: [30, 40, 80] },
    { id: 'Caixa 2', dimensions: [50, 50, 40] },
    { id: 'Caixa 3', dimensions: [50, 80, 60] }
  ];

  private productFitsInBox(product: Product, boxDimensions: number[]): boolean {
    const productDims = [product.dimensoes.altura, product.dimensoes.largura, product.dimensoes.comprimento];
    productDims.sort((a, b) => a - b);
    
    const boxDims = [...boxDimensions];
    boxDims.sort((a, b) => a - b); 

    return productDims.every((dim, i) => dim <= boxDims[i]);
  }

  private findSuitableBox(product: Product): string | null {
    for (const box of this.boxes) {
      if (this.productFitsInBox(product, box.dimensions)) {
        return box.id;
      }
    }
    return null;
  }

  private groupProductsByBox(products: Product[]): Map<string | null, Product[]> {
    const groups = new Map<string | null, Product[]>();
    
    for (const product of products) {
      const boxId = this.findSuitableBox(product);
      
      if (!groups.has(boxId)) {
        groups.set(boxId, []);
      }
      
      groups.get(boxId).push(product);
    }
    
    return groups;
  }

  private productsFitTogether(products: Product[], boxId: string): boolean {
    const box = this.boxes.find(b => b.id === boxId);
    if (!box) return false;
    
    return products.every(product => this.productFitsInBox(product, box.dimensions));
  }

  private processOrder(order: Order): PackedOrder {
    const productGroups = this.groupProductsByBox(order.produtos);
    const packedBoxes: PackedBox[] = [];
    if (productGroups.has(null)) {
      const nonFittingProducts = productGroups.get(null);
      packedBoxes.push({
        caixa_id: null,
        produtos: nonFittingProducts.map(p => p.produto_id),
        observacao: 'Produto não cabe em nenhuma caixa disponível.'
      });
    }

    for (const [boxId, products] of productGroups.entries()) {
      if (boxId !== null) {
        if (this.productsFitTogether(products, boxId)) {
          packedBoxes.push({
            caixa_id: boxId,
            produtos: products.map(p => p.produto_id)
          });
        } else {
          for (const product of products) {
            packedBoxes.push({
              caixa_id: boxId,
              produtos: [product.produto_id]
            });
          }
        }
      }
    }
    
    return {
      pedido_id: order.pedido_id,
      caixas: packedBoxes
    };
  }

  processPacking(packingRequest: PackingRequest): PackingResponse {
    const processedOrders: PackedOrder[] = [];
    
    for (const order of packingRequest.pedidos) {
      processedOrders.push(this.processOrder(order));
    }
    
    return {
      pedidos: processedOrders
    };
  }
}