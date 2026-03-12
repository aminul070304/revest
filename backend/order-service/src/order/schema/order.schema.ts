import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps:true })
export class Order {

  @Prop()
  productId:string;

  @Prop()
  quantity:number;

  @Prop()
  totalPrice:number;

}

export const OrderSchema = SchemaFactory.createForClass(Order);