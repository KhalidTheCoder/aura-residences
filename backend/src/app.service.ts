/**
 * @fileoverview Main application service
 * @module app.service
 */

import { Injectable } from '@nestjs/common';

/**
 * App Service
 * @class AppService
 * @description
 * Root service containing business logic for the application.
 * Can be extended with database queries, external API calls, etc.
 *
 * @example
 * // Inject into controllers
 * constructor(private readonly appService: AppService) {}
 *
 * // Use methods
 * const result = this.appService.getHello();
 */
@Injectable()
export class AppService {
  /**
   * Get hello message
   * @function getHello
   * @returns {string} Welcome message
   * @description
   * Simple method to verify API is running.
   *
   * @example
   * const message = this.appService.getHello();
   * // Returns: 'Sung'
   */
  getHello(): string {
    return 'Sung';
  }
}
