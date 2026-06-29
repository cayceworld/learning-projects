import { Component, signal } from '@angular/core';
import { UserForm } from './components/user-form/user-form';
import { FoodForm } from './components/food-form/food-form';

@Component({
  selector: 'app-root',
  imports: [UserForm, FoodForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-forms-playground');
}
