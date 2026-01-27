/**
 * Error logging utility for console-based error tracking.
 * In production, this could be extended to send to a logging service.
 */

export interface ErrorLog {
  timestamp: number;
  message: string;
  stack?: string;
  context?: Record<string, any>;
  severity: 'error' | 'warning' | 'info';
}

class ErrorLogger {
  private logs: ErrorLog[] = [];
  private maxLogs = 100; // Keep last 100 errors

  /**
   * Log an error with context
   */
  logError(error: Error | string, context?: Record<string, any>) {
    const errorLog: ErrorLog = {
      timestamp: Date.now(),
      message: typeof error === 'string' ? error : error.message,
      stack: typeof error === 'string' ? undefined : error.stack,
      context,
      severity: 'error',
    };

    this.logs.push(errorLog);
    
    // Trim old logs
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Console output with styling
    console.group(`🔴 Error: ${errorLog.message}`);
    console.error('Message:', errorLog.message);
    if (errorLog.stack) {
      console.error('Stack:', errorLog.stack);
    }
    if (context) {
      console.error('Context:', context);
    }
    console.error('Time:', new Date(errorLog.timestamp).toISOString());
    console.groupEnd();

    return errorLog;
  }

  /**
   * Log a warning
   */
  logWarning(message: string, context?: Record<string, any>) {
    const warningLog: ErrorLog = {
      timestamp: Date.now(),
      message,
      context,
      severity: 'warning',
    };

    this.logs.push(warningLog);

    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    console.warn(`⚠️ Warning: ${message}`, context || '');

    return warningLog;
  }

  /**
   * Log info message
   */
  logInfo(message: string, context?: Record<string, any>) {
    const infoLog: ErrorLog = {
      timestamp: Date.now(),
      message,
      context,
      severity: 'info',
    };

    this.logs.push(infoLog);

    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    console.info(`ℹ️ Info: ${message}`, context || '');

    return infoLog;
  }

  /**
   * Get all logged errors
   */
  getLogs(): ErrorLog[] {
    return [...this.logs];
  }

  /**
   * Get logs by severity
   */
  getLogsBySeverity(severity: 'error' | 'warning' | 'info'): ErrorLog[] {
    return this.logs.filter((log) => log.severity === severity);
  }

  /**
   * Clear all logs
   */
  clearLogs() {
    this.logs = [];
    console.log('🧹 Error logs cleared');
  }

  /**
   * Export logs as JSON (useful for debugging)
   */
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Get error statistics
   */
  getStats() {
    const errors = this.logs.filter((log) => log.severity === 'error').length;
    const warnings = this.logs.filter((log) => log.severity === 'warning').length;
    const info = this.logs.filter((log) => log.severity === 'info').length;

    return {
      total: this.logs.length,
      errors,
      warnings,
      info,
    };
  }
}

// Singleton instance
export const errorLogger = new ErrorLogger();

// Convenience functions
export const logError = (error: Error | string, context?: Record<string, any>) =>
  errorLogger.logError(error, context);

export const logWarning = (message: string, context?: Record<string, any>) =>
  errorLogger.logWarning(message, context);

export const logInfo = (message: string, context?: Record<string, any>) =>
  errorLogger.logInfo(message, context);
