import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { IsNotEmpty, Min } from 'class-validator';

@InputType()
export class CreateProductInput {
  @Field()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @Field(() => Float)
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @Field(() => Int)
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}
