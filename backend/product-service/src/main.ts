import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {

  const app = await NestFactory.createMicroservice(AppModule, {

    transport: Transport.GRPC,

    options: {
      package: 'product',
      protoPath: join(__dirname, '../../proto/product.proto'),
      url: '0.0.0.0:50051',
    },

  });

  await app.listen();

  console.log("Product gRPC service running on 50051");

}

bootstrap();