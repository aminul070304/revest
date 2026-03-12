"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.GRPC,
        options: {
            package: 'product',
            protoPath: (0, path_1.join)(__dirname, '../../proto/product.proto'),
            url: '0.0.0.0:50051',
        },
    });
    await app.listen();
    console.log("Product gRPC service running on 50051");
}
bootstrap();
//# sourceMappingURL=main.js.map