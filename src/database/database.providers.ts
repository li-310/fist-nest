import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

export const PG_CONNECTION = 'PG_CONNECTION';

export const databaseProviders: Provider[] = [
  {
    provide: PG_CONNECTION,
    inject: [ConfigService],
    useFactory: (configService: ConfigService): Pool =>
      new Pool({
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        user: configService.get<string>('DB_USER', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', ''),
        database: configService.get<string>('DB_NAME', 'postgres'),
      }),
  },
];
