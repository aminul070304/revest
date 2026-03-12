import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schema/order.schema';
import { getProduct } from '../product-client/product.client';

@Injectable()
export class OrderService {

  constructor(
    @InjectModel(Order.name) private orderModel:Model<Order>
  ){}

  async create(data:any){

    const product = await getProduct(data.productId);

    const order = {
      productId:data.productId,
      quantity:data.quantity,
      totalPrice: product.price * data.quantity
    }

    return this.orderModel.create(order);
  }

  async findAll(){

    const orders = await this.orderModel.find();

    const enriched = await Promise.all(
      orders.map(async (o:any)=>{
        const product = await getProduct(o.productId)

        return {
          ...o.toObject(),
          product
        }
      })
    )

    return enriched;
  }

}