import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderNotification } from '../../services/order-notification';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly orderNotificationService = inject(OrderNotification);

  protected readonly lastMessage = signal<string | null>(null);



  constructor() {
    this.orderNotificationService.messages$
      .pipe(takeUntilDestroyed())
      .subscribe((message) => this.lastMessage.set(message));

  }
}
