import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loadQuote, loadQuoteFailure, loadQuoteSuccess } from './quote.actions';
import { catchError, map, of, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable()
export class QuoteEffects {
  actions = inject(Actions);
  http = inject(HttpClient);

  loadQuotes$ = createEffect(() =>
    this.actions.pipe(
      ofType(loadQuote),
      switchMap(() =>
        this.http.get('https://jsonplaceholder.typicode.com/posts/23').pipe(
          map((quote) => loadQuoteSuccess({ quote: JSON.stringify(quote) })),
          catchError((error) => of(loadQuoteFailure(error))),
        ),
      ),
    ),
  );
}
