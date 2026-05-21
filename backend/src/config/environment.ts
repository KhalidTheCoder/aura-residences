import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  IsString,
  IsUrl,
  ValidationError,
  validateSync,
} from 'class-validator';

/**
 * Node Environment Enum
 * @enum {string}
 * @description Available environment modes for the application
 */
export enum NodeEnvironment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TESTING = 'testing',
}

/**
 * Environment Variables Configuration
 * @class EnvironmentVariables
 * @description
 * Type-safe environment variable definitions with validation.
 * All variables are validated on application startup.
 *
 * @example
 * // Access in services
 * const port = process.env.PORT; // 5000
 * const env = process.env.NODE_ENV; // 'development'
 */
export class EnvironmentVariables {
  /**
   * Node environment
   * @type {NodeEnvironment}
   * @default NodeEnvironment.DEVELOPMENT
   */
  @IsEnum(NodeEnvironment)
  NODE_ENV: NodeEnvironment = NodeEnvironment.DEVELOPMENT;

  /**
   * Server port
   * @type {number}
   * @default 5000
   */
  @IsNumber()
  PORT: number = 5000;

  /**
   * PostgreSQL database connection string
   * @type {string}
   * @required
   */
  @IsString()
  DATABASE_URL!: string;

  /**
   * CORS origin for frontend requests
   * @type {string}
   * @default 'http://localhost:3000'
   */
  @IsUrl()
  CORS_ORIGIN: string = 'http://localhost:3000';

  /**
   * Application logging level
   * @type {string}
   * @default 'debug'
   * @values ['error', 'warn', 'info', 'debug', 'verbose']
   */
  @IsString()
  LOG_LEVEL: string = 'debug';
}

/**
 * Validate and Get Environment Configuration
 * @function validateEnvironment
 * @returns {EnvironmentVariables} Validated environment configuration
 * @throws {Error} If environment validation fails
 * @description
 * Validates all environment variables against the EnvironmentVariables class.
 * Throws an error with detailed messages if validation fails.
 * Must be called on application startup.
 *
 * @example
 * // In main.ts
 * const config = validateEnvironment();
 * console.log(config.PORT); // 5000
 */
export function validateEnvironment(): EnvironmentVariables {
  const config = plainToInstance(EnvironmentVariables, process.env, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(config, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessage = errors
      .map((error: ValidationError) => {
        const constraints = error.constraints ?? {};
        const messages = Object.values(constraints).join(', ');
        return `  ${error.property}: ${messages}`;
      })
      .join('\n');

    throw new Error(`Environment validation failed:\n${errorMessage}`);
  }

  return config;
}
