import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { BANNED_PRODUCT } from './tokens/banned-product';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { groceryReducer } from './components/grocery-order-form/grocery.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    { provide: BANNED_PRODUCT, useValue: { name: 'tobacco' } },
    provideRouter(routes),
    provideStore({ grocery: groceryReducer }),
  ],
};
