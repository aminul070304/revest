import { Module } from '@nestjs/common';
import { OrderModule } from './order/order.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [

    ClientsModule.register([
      {
        name: 'PRODUCT_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'product',
          protoPath: join(__dirname, '../../proto/product.proto'),
          url: 'localhost:50051'
        }
      }
    ]),

    MongooseModule.forRoot(
      "mongodb+srv://healthism25:healthism25%40123@cluster0.5o3if3g.mongodb.net/assignment"
    ),

    OrderModule

  ],
})
export class AppModule {}