import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  imports: [DatabaseModule],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
