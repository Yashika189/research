import { Module, OnApplicationBootstrap } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_FILTER, APP_INTERCEPTOR } from "@nestjs/core";
import { AcceptLanguageResolver, I18nModule, QueryResolver } from "nestjs-i18n";
import { join } from "path";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { configuration } from "./config/configuration";
import { DataBaseModule } from "./database";
import { AllExceptionsFilter } from "./middlewares/filters/exceptions.filter";
import { SimpleResponseInterceptor } from "./middlewares/interceptors/response.interceptor";
import { EncryptionModule } from "./providers/encryption";
import { ExpensesModule } from "./modules/expenses/expenses.module";
import { CategoriesModule } from "./modules/categories/categories.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    I18nModule.forRoot({
      fallbackLanguage: "en",
      loaderOptions: {
        path: join(__dirname, "../src/", "/i18n/"),
        watch: true,
      },
      resolvers: [QueryResolver, AcceptLanguageResolver],
    }),
    DataBaseModule,
    EncryptionModule,
    ExpensesModule,
    CategoriesModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: SimpleResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule implements OnApplicationBootstrap {
  constructor(
    private readonly configService: ConfigService,
  ) { }

  async onApplicationBootstrap() {
    // Initialization logic for new project
  }
}
