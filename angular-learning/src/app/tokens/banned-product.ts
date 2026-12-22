import { InjectionToken } from '@angular/core';

export interface BannedProduct {
  name: string;
}

export const BANNED_PRODUCT = new InjectionToken<BannedProduct>('BANNED_PRODUCT');
