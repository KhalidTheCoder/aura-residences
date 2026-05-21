/**
 * @fileoverview Main application module
 * @module app.module
 */

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';

/**
 * App Module
 * @class AppModule
 * @description
 * Root module of the application that organizes all feature modules,
 * controllers, and services. Imports the global Prisma module for
 * database access throughout the application.
 *
 * @example
 * // Module structure:
 * // - Imports: [PrismaModule] // Global database access
 * // - Controllers: [AppController] // Root API endpoints
 * // - Providers: [AppService] // Business logic services
 */
@Module({
  imports: [PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
