import { Injectable } from '@angular/core';

export abstract class Logger {
  abstract log(message: string): void;
}

@Injectable({
  providedIn: 'root'
})
export class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[ConsoleLogger]: ${message}`);
  }
}

@Injectable({
  providedIn: 'root'
})
export class AdvancedLogger extends ConsoleLogger {
  override log(message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[AdvancedLogger - ${timestamp}]: ${message}`);
  }
}
