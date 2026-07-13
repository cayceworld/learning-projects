import { Component, effect, inject, resource, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { GroceryValidator } from '../../validators/grocery.validator';
import { UnitLabelPipe } from '../../pipes/unit-label-pipe';
import { ItemCountPipe } from '../../pipes/item-count-pipe';
import { debounceTime, distinctUntilChanged, firstValueFrom } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Grocery } from '../../services/grocery';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-grocery-order-form',
  imports: [
    ReactiveFormsModule,
    TitleCasePipe,
    SlicePipe,
    UpperCasePipe,
    UnitLabelPipe,
    ItemCountPipe,
  ],
  templateUrl: './grocery-order-form.html',
  styleUrl: './grocery-order-form.css',
})
export class GroceryOrderForm {
  protected gr = inject(Grocery);
  protected order = this.gr.order;
  protected items = this.gr.items;

  protected http = inject(HttpClient);

  protected submitting = signal(false);
  protected submitError = signal(false);

  protected customerValue = toSignal(
    this.order.get('customer')!.valueChanges.pipe(debounceTime(500), distinctUntilChanged()),
    { initialValue: 'John' },
  );

  constructor() {
    effect(() => {
      console.log('New customer:', this.customerValue());
    });
  }

  protected remove(i: number): void {
    this.gr.removeItem(i);
  }

  protected add() {
    this.gr.addItem();
  }

  protected sendOrder() {
    this.submitting.set(true);
    this.submitError.set(false);

    this.http
      .post('https://jsonplaceholder.typicode.com/posts', this.order.getRawValue())
      .subscribe({
        next: () => this.submitting.set(false),
        error: () => {
          this.submitting.set(false);
          this.submitError.set(true);
        },
      });
  }
}
