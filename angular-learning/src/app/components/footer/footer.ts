import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { from, interval, map, of, take } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly text = input<string>('');
  readonly message = output<string>();

  protected developer$ = of('Vlad');
  protected hobbies$ = from(['real trap shit', 'cycling', 'guitar', 'computer science']);

  protected userInput = signal('');

  protected readonly tickers$ = interval(1000).pipe(
    take(8),
    map((tick) => {
      const minutes = Math.floor(tick / 60);
      const seconds = tick % 60;

      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }),
  );

  protected send(): void {
    this.message.emit('This is a message from child component');
  }

  ngOnInit(): void {
    console.log('Footer is created!');
  }

  ngOnDestroy(): void {
    console.log('Footer is destroyed!');
  }
}
