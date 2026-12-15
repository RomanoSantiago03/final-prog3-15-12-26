import { Injectable } from '@nestjs/common';
import { Product } from './product.model';

// Patrón Repository: contrato de acceso a datos
export interface IProductsRepository {
  findAll(): Product[];
  findById(id: number): Product | undefined;
  create(data: Omit<Product, 'id'>): Product;
  update(product: Product): Product;
}

export const PRODUCTS_REPOSITORY = 'PRODUCTS_REPOSITORY';

// Implementación en memoria (se puede reemplazar por MongoDB sin tocar el Service)
@Injectable()
export class InMemoryProductsRepository implements IProductsRepository {
  private products: Product[] = [
    { id: 1, name: 'Mouse', price: 15000, stock: 10 },
    { id: 2, name: 'Teclado', price: 30000, stock: 0 },
  ];
  private nextId = 3;

  findAll() {
    return this.products;
  }

  findById(id: number) {
    return this.products.find((p) => p.id === id);
  }

  create(data: Omit<Product, 'id'>) {
    const product = { id: this.nextId++, ...data };
    this.products.push(product);
    return product;
  }

  update(product: Product) {
    const i = this.products.findIndex((p) => p.id === product.id);
    this.products[i] = product;
    return product;
  }
}
