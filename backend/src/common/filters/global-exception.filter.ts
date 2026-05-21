/**
 * @fileoverview Global exception filter for standardized error handling
 * @module common/filters/global-exception
 */

import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

/**
 * Global Exception Filter
 * @class GlobalExceptionFilter
 * @implements {ExceptionFilter}
 * @description
 * Catches all unhandled exceptions and returns standardized error responses.
 * Provides consistent error format across all API endpoints.
 *
 * @example
 * // Returns standardized error response:
 * {
 *   "statusCode": 400,
 *   "message": "Validation error",
 *   "errors": [...],
 *   "timestamp": "2024-05-21T12:00:00.000Z"
 * }
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  /**
   * Logger instance for error logging
   * @private
   * @type {Logger}
   */
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  /**
   * Catch and handle all exceptions
   * @param {unknown} exception - The caught exception
   * @param {ArgumentsHost} host - NestJS arguments host for accessing request/response
   * @returns {void}
   * @description
   * Processes exceptions and sends standardized error responses to clients.
   * Logs errors for debugging and monitoring.
   */
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: unknown = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const exObj = exceptionResponse as Record<string, unknown>;
        message = (exObj.message as string) ?? message;
        errors = exObj.error;
      } else {
        message = exceptionResponse;
      }
    } else if (exception instanceof Error) {
      message = exception.message;

      // Log unexpected errors for debugging
      this.logger.error('Unhandled exception:', {
        message: exception.message,
        stack: exception.stack,
      });
    } else {
      // Log unknown error types
      this.logger.error('Unknown exception:', exception);
    }

    // Special handling for validation errors
    if (exception instanceof BadRequestException) {
      const exceptionResponse = exception.getResponse();
      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const exObj = exceptionResponse as Record<string, unknown>;
        errors = exObj.message;
      }
    }

    /**
     * Standardized error response format
     * @typedef {Object} ErrorResponse
     * @property {number} statusCode - HTTP status code
     * @property {string} message - Error message
     * @property {unknown} [errors] - Detailed error information
     * @property {string} timestamp - ISO timestamp of error
     */
    response.status(status).json({
      statusCode: status,
      message,
      errors,
      timestamp: new Date().toISOString(),
    });
  }
}
