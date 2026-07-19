import { Component, inject } from '@angular/core';
import { QuoteFacade } from './quote.facade';

@Component({
  selector: 'app-quote-widget',
  imports: [],
  templateUrl: './quote-widget.html',
})
export class QuoteWidget {
  private readonly quoteFacade = inject(QuoteFacade);

  protected readonly quote = this.quoteFacade.quote;
  protected readonly loading = this.quoteFacade.loading
  protected readonly error = this.quoteFacade.error;

  protected fetchQuote(): void {
    this.quoteFacade.getQuote();
  }
}
