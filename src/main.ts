import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new FastifyAdapter());

  app.enableCors({
    origin: true,
    credentials: true,
  });

  await app.listen(8000, '0.0.0.0');
  console.log('🚀 Connect RPC server running on http://localhost:8000');
}

bootstrap();
