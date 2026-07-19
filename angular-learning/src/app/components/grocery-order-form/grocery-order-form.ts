import { Component, effect, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { UnitLabelPipe } from '../../pipes/unit-label-pipe';
import { ItemCountPipe } from '../../pipes/item-count-pipe';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Grocery } from '../../services/grocery';
import { HttpClient } from '@angular/common/http';
import { OrderNotification } from '../../services/order-notification';
import { Store } from '@ngrx/store';
import { sendNotification } from './grocery.actions';
import { notifications, notificationsTotal } from './grocery.selectors';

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

  protected orderNotificationService = inject(OrderNotification);

  protected http = inject(HttpClient);

  protected submitting = signal(false);
  protected submitError = signal(false);

  protected customerValue = toSignal(
    this.order.get('customer')!.valueChanges.pipe(debounceTime(500), distinctUntilChanged()),
    { initialValue: 'John' },
  );

  private readonly store = inject(Store);
  protected readonly totalNotifications = toSignal(this.store.select(notificationsTotal));
  protected readonly notifications = this.store.selectSignal(notifications);

  constructor() {
    effect(() => {
      console.log('New customer:', this.customerValue());
      console.log('Notifications count', this.totalNotifications());
    });
  }

  protected remove(i: number): void {
    this.gr.removeItem(i);
  }

  protected add(): void {
    this.gr.addItem();
  }

  protected sendOrder(): void {
    this.submitting.set(true);
    this.submitError.set(false);

    this.http
      .post('https://jsonplaceholder.typicode.com/posts', this.order.getRawValue())
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.orderNotificationService.notify('Your order was successfully placed.');
          this.store.dispatch(sendNotification({ message: 'Your order was successfully placed.' }));
        },
        error: () => {
          this.submitting.set(false);
          this.submitError.set(true);
        },
      });
  }
}
