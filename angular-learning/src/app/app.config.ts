import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { BANNED_PRODUCT } from './tokens/banned-product';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { groceryReducer } from './components/grocery-order-form/grocery.reducer';
import { quoteReducer } from './components/quote-widget/quote.reducer';
import { QuoteEffects } from './components/quote-widget/quote.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    { provide: BANNED_PRODUCT, useValue: { name: 'tobacco' } },
    provideRouter(routes),
    provideStore({ grocery: groceryReducer, quote: quoteReducer }),
    provideEffects([QuoteEffects]),
  ],
};
