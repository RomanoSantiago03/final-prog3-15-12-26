import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.model';
import { CreateProductInput } from './create-product.input';
import type { IProductsRepository } from './products.repository';
import { PRODUCTS_REPOSITORY } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(PRODUCTS_REPOSITORY) private readonly repo: IProductsRepository,
  ) {}

  findAll(): Product[] {
    return this.repo.findAll();
  }

  findOne(id: number): Product {
    const product = this.repo.findById(id);
    if (!product) throw new NotFoundException(`Producto ${id} no encontrado`);
    return product;
  }

  create(input: CreateProductInput): Product {
    return this.repo.create(input);
  }

  updateStock(id: number, stock: number): Product {
    if (stock < 0) throw new BadRequestException('El stock no puede ser menor que cero');
    const product = this.findOne(id);
    return this.repo.update({ ...product, stock });
  }
}
