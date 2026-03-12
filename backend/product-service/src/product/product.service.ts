import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema/product.schema';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {

  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>
  ) {}

  create(data: CreateProductDto) {
    return this.productModel.create(data);
  }

  findAll() {
    return this.productModel.find();
  }

  findOne(id: string) {
    return this.productModel.findById(id);
  }

  update(id: string, data: any) {
    return this.productModel.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }

}