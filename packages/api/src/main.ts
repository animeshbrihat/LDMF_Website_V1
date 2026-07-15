import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true })
  app.setGlobalPrefix('api/v1')
  app.enableCors({ origin: ['http://localhost:3000', 'http://localhost:3001'] })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))

  const config = new DocumentBuilder()
    .setTitle('LDMF API')
    .setDescription('Lagni Devi Memorial Foundation REST API')
    .setVersion('1.0')
    .addBearerAuth()
    .build()
  SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, config))

  await app.listen(4000)
  console.log('LDMF API: http://localhost:4000/api/v1')
  console.log('Swagger docs: http://localhost:4000/api/docs')
}

bootstrap()
