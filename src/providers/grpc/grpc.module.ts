import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { resolve } from "node:path";
import { CircuitBreakerModule } from "./circuit-breaker/circuit-breaker.module";
import { CircuitBreaker } from "./circuit-breaker/circuit-breaker.service";
import { SERVICES } from "./grpc.constants";
import { GrpcService } from "./grpc.service";

@Module({
  imports: [
    CircuitBreakerModule.register({
      failureThreshold: 3,
      successThreshold: 3,
      timeout: 60000,
    }),
    ClientsModule.registerAsync(
      Object.values(SERVICES).map(([name, pkg, protoFileName]) => ({
        name,
        inject: [ConfigService, CircuitBreaker],
        useFactory(configService: ConfigService, breaker: CircuitBreaker) {
          return {
            transport: Transport.GRPC,
            options: {
              url: configService.get<string>("GRPC_CLIENTS")[name],
              package: pkg,
              protoPath: resolve(__dirname, `../../proto/${protoFileName}`),
              channelOptions: {
                "grpc.keepalive_time_ms": 30000,
                "grpc.keepalive_timeout_ms": 10000,
                "grpc.keepalive_permit_without_calls": 1,
                "grpc.http2.max_pings_without_data": 0,
                "grpc.enable_retries": 1,
                "grpc.max_reconnect_backoff_ms": 2000,
              },
            },
          };
        },
      })),
    ),
  ],
  providers: [GrpcService],
  exports: [GrpcService],
})
@Global()
export class GrpcModule {}
