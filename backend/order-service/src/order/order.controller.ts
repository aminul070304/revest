import { Controller, Post, Get, Body } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('orders')
export class OrderController {

  constructor(private service:OrderService){}

  @Post()
  create(@Body() body){
    return this.service.create(body);
  }

  @Get()
  findAll(){
    return this.service.findAll();
  }

}