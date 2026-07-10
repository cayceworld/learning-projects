import { inject, Injectable } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { GroceryValidator } from '../validators/grocery.validator';
import { BANNED_PRODUCT } from '../tokens/banned-product';

@Injectable({
  providedIn: 'root',
})
export class Grocery {
  protected fb = inject(FormBuilder);
  protected bannedItem = inject(BANNED_PRODUCT);

  public order = this.fb.group({
    customer: ['', Validators.required],
    items: this.fb.array(
      [
        this.fb.group({
          product: ['', [Validators.required, GroceryValidator(this.bannedItem.name)]],
          quantity: ['', [Validators.required, Validators.min(1)]],
        }),
      ],
      Validators.required,
    ),
  });

  public get items(): FormArray {
    return this.order.get('items') as FormArray;
  }

  public removeItem(index: number): void {
    this.items.removeAt(index);
  }

  public addItem(): void {
    const item = this.fb.group({
      product: ['', [Validators.required, GroceryValidator(this.bannedItem.name)]],
      quantity: ['', [Validators.required, Validators.min(1)]],
    });

    this.items.push(item);
  }
}
