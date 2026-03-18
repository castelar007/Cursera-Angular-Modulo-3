import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { APP_CONFIG } from './core/di/config.token';
import { AdvancedLogger, ConsoleLogger, Logger } from './core/di/logger.service';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { itemsReducer } from './state/items.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({ items: itemsReducer }),
    // Requirement 3: InjectionToken with useValue
    { provide: APP_CONFIG, useValue: { apiEndpoint: 'http://localhost:3000/api/items' } },
    // Requirement 4: useClass to bind abstract/interface to concrete class
    { provide: Logger, useClass: ConsoleLogger },
    // Requirement 5: useExisting to inject a class X with class Y
    { provide: ConsoleLogger, useExisting: AdvancedLogger },
  ]
};
