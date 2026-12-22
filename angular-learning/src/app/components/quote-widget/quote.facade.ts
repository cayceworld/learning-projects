import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectQuote, selectQuoteError, selectQuoteLoading } from './quote.selectors';
import { loadQuote } from './quote.actions';

@Injectable({ providedIn: 'root' })
export class QuoteFacade {
  private readonly store = inject(Store);

  readonly quote = this.store.selectSignal(selectQuote);
  readonly loading = this.store.selectSignal(selectQuoteLoading);
  readonly error = this.store.selectSignal(selectQuoteError);

  getQuote(): void {
    this.store.dispatch(loadQuote());
  }
}
