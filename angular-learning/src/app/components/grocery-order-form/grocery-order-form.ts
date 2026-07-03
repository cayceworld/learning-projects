import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { GroceryValidator } from '../../validators/grocery.validator';
import { UnitLabelPipe } from '../../pipes/unit-label-pipe';
import { ItemCountPipe } from '../../pipes/item-count-pipe';

@Component({
  selector: 'app-grocery-order-form',
  imports: [
    ReactiveFormsModule,
    JsonPipe,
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
  private fb = inject(FormBuilder);

  protected order = this.fb.group({
    customer: ['John', Validators.required],
    items: this.fb.array(
      [
        this.fb.group({
          product: ['', [Validators.required, GroceryValidator('tobacco')]],
          quantity: ['', [Validators.required, Validators.min(1)]],
        }),
      ],
      Validators.required,
    ),
  });

  protected get items(): FormArray {
    return this.order.get('items') as FormArray;
  }

  protected removeItem(i: number): void {
    this.items.removeAt(i);
  }

  protected addItem() {
    const item = this.fb.group({
      product: ['', [Validators.required, GroceryValidator('tobacco')]],
      quantity: ['', [Validators.required, Validators.min(1)]],
    });

    this.items.push(item);
  }
}
