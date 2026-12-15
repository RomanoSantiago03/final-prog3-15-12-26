import { Module } from '@nestjs/common';
import { ProductsResolver } from './products.resolver';
import { ProductsService } from './products.service';
import { InMemoryProductsRepository, PRODUCTS_REPOSITORY } from './products.repository';

@Module({
  providers: [
    ProductsResolver,
    ProductsService,
    { provide: PRODUCTS_REPOSITORY, useClass: InMemoryProductsRepository },
  ],
})
export class ProductsModule {}
