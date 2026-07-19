import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { loadQuote } from './quote.actions';
import { selectQuote, selectQuoteError, selectQuoteLoading } from './quote.selectors';

@Component({
  selector: 'app-quote-widget',
  imports: [],
  templateUrl: './quote-widget.html',
})
export class QuoteWidget {
  private readonly store = inject(Store);

  protected readonly quote = toSignal(this.store.select(selectQuote), { initialValue: null });
  protected readonly loading = toSignal(this.store.select(selectQuoteLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(selectQuoteError), { initialValue: false });

  protected fetchQuote(): void {
    this.store.dispatch(loadQuote());
  }
}
