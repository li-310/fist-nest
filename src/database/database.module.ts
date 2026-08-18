import { Global, Module } from '@nestjs/common';
import { databaseProviders, PG_CONNECTION } from './database.providers';
import { DatabaseService } from './database.service';

@Global()
@Module({
  providers: [...databaseProviders, DatabaseService],
  exports: [PG_CONNECTION, DatabaseService],
})
export class DatabaseModule {}
