import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const swaggerConfig = new DocumentBuilder()
  .setTitle('Booking room API')
  .setDescription('Backend API for book_room project')
  .setVersion('1.0')
  .build();

export const createSwaggerDocument = (app: INestApplication) =>
  SwaggerModule.createDocument(app, swaggerConfig);
