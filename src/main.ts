import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3000);

  await app.listen(port);
}

bootstrap()
  .then(() => {
    console.log('启动成功: http://localhost:3001');
  })
  .catch((err) => {
    console.error('启动失败:', err);
  });
