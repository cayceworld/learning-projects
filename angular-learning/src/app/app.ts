import { Component, signal } from '@angular/core';
import { ProfileForm } from './components/profile-form/profile-form';

@Component({
  selector: 'app-root',
  imports: [ProfileForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-forms-playground');
}
