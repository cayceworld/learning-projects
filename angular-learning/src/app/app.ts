import { Component, signal } from '@angular/core';
import { appTagline, appTitle, footerText } from './header-vars';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Footer, Header],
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
