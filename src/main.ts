import compression from "@fastify/compress";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";
import { ErrorInterceptor } from "./middlewares/interceptors/error.interceptor";
import { createDocument, preAuthenticationDocs } from "./swagger";

import { contentParser } from "fastify-multer";
import { join } from "path";
import { loadSecretsToProcessEnv } from "./utils";

async function bootstrap() {
  await loadSecretsToProcessEnv();
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({
      bodyLimit: 104857600, // 100 MB in bytes
      logger: {
        transport: {
          target: "pino-pretty",
          options: {
            translateTime: "SYS:standard",
          },
        },
      },
    }),
  );

  await app.register(compression, { encodings: ["gzip", "deflate"] });

  app.register(contentParser);

  // Global configurations
  app.useGlobalPipes(
    new ValidationPipe({ transform: true, stopAtFirstError: true }),
  );

  app.enableCors({
    origin: "*",
    allowedHeaders: [
      "X-Requested-With",
      "X-HTTP-Method-Override",
      "Content-Type",
      "Accept",
      "Observe",
      "deviceId",
      "deviceType",
      "deviceToken",
      "language",
      "timeZone",
      "timezone",
      "Authorization",
      "api_key",
      "*",
    ],
    methods: "GET,PUT,POST,DELETE,UPDATE,PATCH,OPTIONS",
  });

  // Listen on configured port
  const configService = app.get(ConfigService);
  const port = configService.get("PORT");
  const serviceUrl = configService.get("SERVICE_URL");
  const serviceName = configService.get("SERVICE_NAME");

  app.setGlobalPrefix(`/${serviceName.toLowerCase()}/api/v1`);

  app.useGlobalInterceptors(
    new ErrorInterceptor(),
  );

  app.useStaticAssets({
    root: join(__dirname, "../uploads"),
  });

  // Swagger setup
  createDocument(app);
  preAuthenticationDocs(app);

  await app.listen(port, "0.0.0.0");

  console.log(`SERVER RUNNING ON ${serviceUrl}`);
}
bootstrap();
