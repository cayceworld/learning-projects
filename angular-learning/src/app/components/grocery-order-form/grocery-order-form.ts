import { Component, effect, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { GroceryValidator } from '../../validators/grocery.validator';
import { UnitLabelPipe } from '../../pipes/unit-label-pipe';
import { ItemCountPipe } from '../../pipes/item-count-pipe';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Grocery } from '../../services/grocery';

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
}
