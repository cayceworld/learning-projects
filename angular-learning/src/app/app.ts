import { Component, signal } from '@angular/core';
import { GroceryOrderForm } from './components/grocery-order-form/grocery-order-form';
import { appTagline, appTitle, footerText } from './header-vars';
import { Footer } from './components/footer/footer';
import { ProfileForm } from './components/profile-form/profile-form';

@Component({
  selector: 'app-root',
  imports: [GroceryOrderForm, Footer, ProfileForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-forms-playground');
  protected readonly appTitle = appTitle;
  protected readonly appTagline = appTagline;
  protected readonly footerText = footerText;

  protected showFooter = signal<boolean>(true);

  protected getMessage(message: string) {
    console.log(message);
  }
}
