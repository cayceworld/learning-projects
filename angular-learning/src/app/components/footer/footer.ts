import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly text = input<string>('');
  readonly message = output<string>();

  protected send(): void {
    this.message.emit('This is a message from child component');
  }

  ngOnInit():void {
    console.log('Footer is created!');
  }

  ngOnDestroy():void {
    console.log('Footer is destroyed!');
  }
}
