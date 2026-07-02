import { Component, signal } from '@angular/core';
import { GroceryOrderForm } from './components/grocery-order-form/grocery-order-form';

@Component({
  selector: 'app-root',
  imports: [GroceryOrderForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-forms-playground');
}
