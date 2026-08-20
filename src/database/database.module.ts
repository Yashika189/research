import { Module } from "@nestjs/common";
import { MongoServiceModule } from "./mongodb/mongo.module";

@Module({
  imports: [MongoServiceModule],
  providers: [],
  exports: [MongoServiceModule],
})
export class DataBaseModule {}
