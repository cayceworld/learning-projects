import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderNotification {
  private readonly messages = new Subject<string>();
  public readonly messages$ = this.messages.asObservable();

  public notify(message: string): void {
    this.messages.next(message);
  }
}
