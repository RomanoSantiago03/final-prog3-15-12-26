import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Product } from './product.model';
import { ProductsService } from './products.service';
import { CreateProductInput } from './create-product.input';

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [Product])
  products() {
    return this.productsService.findAll();
  }

  @Query(() => Product)
  product(@Args('id', { type: () => Int }) id: number) {
    return this.productsService.findOne(id);
  }

  @Mutation(() => Product)
  createProduct(@Args('input') input: CreateProductInput) {
    return this.productsService.create(input);
  }

  @Mutation(() => Product)
  updateStock(
    @Args('id', { type: () => Int }) id: number,
    @Args('stock', { type: () => Int }) stock: number,
  ) {
    return this.productsService.updateStock(id, stock);
  }
}
