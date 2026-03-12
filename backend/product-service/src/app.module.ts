import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
   MongooseModule.forRoot(
"mongodb+srv://healthism25:healthism25%40123@cluster0.5o3if3g.mongodb.net/appointment?retryWrites=true&w=majority&appName=Cluster0"
),
    ProductModule
  ]
})
export class AppModule {}