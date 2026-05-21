import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common';

/**
 * Bootstrap the NestJS application with professional configuration.
 *
 * @async
 * @function bootstrap
 * @returns {Promise<void>} Initializes and starts the NestJS application
 * @description
 * Sets up the NestJS application with:
 * - Global validation pipe for input validation and transformation
 * - Global exception filter for standardized error handling
 * - CORS configuration for cross-origin requests
 * - Structured logging with timestamps
 * - Graceful error handling with process exit on failure
 *
 * @example
 * // Application starts on port 5000 in development mode
 * await app.listen(5000, '0.0.0.0');
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const port = process.env.PORT ?? 5000;
  const environment = process.env.NODE_ENV ?? 'development';

  /**
   * Global Validation Pipe Configuration
   * @type {ValidationPipe}
   * @description
   * Automatically validates and transforms incoming request data.
   * - whitelist: true - Removes unknown properties
   * - forbidNonWhitelisted: true - Rejects requests with unknown properties
   * - transform: true - Transforms payloads to DTO instances
   * - enableImplicitConversion: true - Converts primitive types automatically
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  /**
   * Global Exception Filter
   * @type {GlobalExceptionFilter}
   * @description
   * Catches all unhandled exceptions and returns standardized error responses.
   * Prevents sensitive error details from being exposed to clients.
   */
  app.useGlobalFilters(new GlobalExceptionFilter());

  /**
   * CORS Configuration
   * @description
   * Enables Cross-Origin Resource Sharing with configurable origin.
   * Supports credentials (cookies, authorization headers).
   */
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
  });

  await app.listen(port, '0.0.0.0');
  logger.log(
    `🚀 Application started in ${environment} mode on http://localhost:${port}`,
  );
}

/**
 * Bootstrap Error Handler
 * @description
 * Catches any errors during application startup and logs them before exiting.
 * Ensures graceful shutdown on initialization failure.
 */
void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  logger.error('Failed to start application', error);
  process.exit(1);
});
