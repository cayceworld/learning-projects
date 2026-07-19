import { createAction, props } from '@ngrx/store';

export const loadQuote = createAction('[Quote] Load Quote');
export const loadQuoteSuccess = createAction(
  '[Quote] Load Quote Success',
  props<{ quote: string }>(),
);
export const loadQuoteFailure = createAction(
  '[Quote] Load Quote Failure',
  props<{ error: string }>(),
);
