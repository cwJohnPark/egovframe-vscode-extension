import * as vscode from "vscode";

/**
 * Logger utility for the extension
 */
export class Logger {
  private static outputChannel: vscode.OutputChannel;

  /**
   * Initialize the logger
   */
  public static initialize(): void {
    this.outputChannel = vscode.window.createOutputChannel(
      "eGovFrame Template Scaffolder"
    );
  }

  /**
   * Log info message
   */
  public static info(message: string): void {
    this.log("INFO", message);
  }

  /**
   * Log warning message
   */
  public static warn(message: string): void {
    this.log("WARN", message);
  }

  /**
   * Log error message
   */
  public static error(message: string, error?: Error): void {
    const errorMessage = error ? `${message}: ${error.message}` : message;
    this.log("ERROR", errorMessage);

    if (error?.stack) {
      this.log("ERROR", error.stack);
    }
  }

  /**
   * Log debug message
   */
  public static debug(message: string): void {
    this.log("DEBUG", message);
  }

  /**
   * Show output channel
   */
  public static show(): void {
    this.outputChannel?.show();
  }

  /**
   * Dispose logger resources
   */
  public static dispose(): void {
    this.outputChannel?.dispose();
  }

  /**
   * Log message with timestamp and level
   */
  private static log(level: string, message: string): void {
    if (!this.outputChannel) {
      this.initialize();
    }

    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;

    this.outputChannel.appendLine(logMessage);

    // Also log to console in development
    if (process.env.NODE_ENV === "development") {
      console.log(logMessage);
    }
  }
}
