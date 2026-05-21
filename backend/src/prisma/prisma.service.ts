/**
 * @fileoverview Prisma database service with connection management
 * @module prisma/prisma.service
 */

import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

/**
 * Prisma Service
 * @class PrismaService
 * @extends {PrismaClient}
 * @implements {OnModuleInit}
 * @implements {OnModuleDestroy}
 * @description
 * Manages database connections and Prisma client lifecycle.
 * Extends PrismaClient for type-safe database operations.
 * Implements automatic connection management on module initialization and destruction.
 *
 * @example
 * // Inject into services
 * constructor(private readonly prisma: PrismaService) {}
 *
 * // Use for queries
 * const users = await this.prisma.user.findMany();
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  /**
   * Logger instance for database operations
   * @private
   * @type {Logger}
   */
  private readonly logger = new Logger(PrismaService.name);

  /**
   * Initialize Prisma Service with connection pool
   * @constructor
   * @description
   * Creates a PostgreSQL connection pool with optimized settings:
   * - min: 2 connections (maintains pool ready)
   * - max: 20 connections (prevents exhaustion)
   * - idleTimeoutMillis: 30000 (cleanup idle connections)
   * - connectionTimeoutMillis: 2000 (fail fast on errors)
   */
  constructor() {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      // Connection pool configuration
      min: 2,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });

    this.logger.debug('PrismaService initialized with connection pool');
  }

  /**
   * NestJS Lifecycle Hook - Module Initialization
   * @async
   * @function onModuleInit
   * @returns {Promise<void>}
   * @description
   * Called when module is initialized.
   * Establishes database connection and validates connectivity.
   * @throws {Error} If database connection fails
   */
  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
      this.logger.log('✓ Database connected successfully');
    } catch (error) {
      this.logger.error('✗ Failed to connect to database', error);
      throw error;
    }
  }

  /**
   * NestJS Lifecycle Hook - Module Destruction
   * @async
   * @function onModuleDestroy
   * @returns {Promise<void>}
   * @description
   * Called when module is destroyed.
   * Gracefully closes database connection and releases resources.
   * @throws {Error} If disconnection fails
   */
  async onModuleDestroy(): Promise<void> {
    try {
      await this.$disconnect();
      this.logger.log('✓ Database disconnected successfully');
    } catch (error) {
      this.logger.error('✗ Failed to disconnect from database', error);
      throw error;
    }
  }
}
