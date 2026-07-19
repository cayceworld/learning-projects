import { createReducer, on } from '@ngrx/store';
import { loadQuote, loadQuoteFailure, loadQuoteSuccess } from './quote.actions';

export interface QuoteState {
  quote: string | null;
  loading: boolean;
  error: boolean;
}

export const initialState: QuoteState = {
  quote: null,
  loading: false,
  error: false,
};

export const quoteReducer = createReducer(
  initialState,
  on(loadQuote, (state): QuoteState => ({ ...state, loading: true, error: false })),
  on(loadQuoteSuccess, (state, { quote }): QuoteState => ({ ...state, loading: false, quote })),
  on(loadQuoteFailure, (state): QuoteState => ({ ...state, loading: false, error: true })),
);