/**
 * @fileoverview Main application controller
 * @module app.controller
 */

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * App Controller
 * @class AppController
 * @description
 * Root controller handling the base API endpoints.
 * Routes all HTTP requests to appropriate services.
 *
 * @example
 * // GET /
 * curl http://localhost:5000/
 * // Returns: "Sung"
 */
@Controller()
export class AppController {
  /**
   * Constructor with dependency injection
   * @param {AppService} appService - Service for business logic
   */
  constructor(private readonly appService: AppService) {}

  /**
   * Get Hello Message
   * @function getHello
   * @http GET /
   * @returns {string} Welcome message from AppService
   * @description
   * Health check endpoint that verifies the API is running.
   * Can be used for load balancer health checks.
   *
   * @example
   * // Request
   * GET http://localhost:5000/
   *
   * // Response
   * "Sung"
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
