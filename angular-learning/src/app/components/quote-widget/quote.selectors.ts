import { createFeatureSelector, createSelector } from '@ngrx/store';
import { QuoteState } from './quote.reducer';

export const selectQuoteState = createFeatureSelector<QuoteState>('quote');

export const selectQuote = createSelector(selectQuoteState, (state: QuoteState): string | null => state.quote);

export const selectQuoteLoading = createSelector(selectQuoteState, (state: QuoteState): boolean => state.loading);

export const selectQuoteError = createSelector(selectQuoteState, (state: QuoteState): boolean => state.error);