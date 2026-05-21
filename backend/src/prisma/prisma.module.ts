/**
 * @fileoverview Prisma database module for global access
 * @module prisma/prisma.module
 */

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * Prisma Module
 * @class PrismaModule
 * @description
 * Global module that provides database access throughout the application.
 * Initializes and manages the Prisma database client.
 * Exported globally so it can be used in any module without re-importing.
 *
 * @decorator @Global() - Makes this module globally available
 * @decorator @Module() - NestJS module decorator
 *
 * @example
 * // Import in AppModule
 * @Module({
 *   imports: [PrismaModule],
 *   // ... other module configuration
 * })
 * export class AppModule {}
 *
 * // Inject in any service
 * constructor(private readonly prisma: PrismaService) {}
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
