import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { BANNED_PRODUCT } from './tokens/banned-product';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    { provide: BANNED_PRODUCT, useValue: { name: 'tobacco' } },
  ],
};
