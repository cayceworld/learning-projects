import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'itemCount',
  pure: false
})
export class ItemCountPipe implements PipeTransform {
  transform(value: unknown[]): number {
    return value.length;
  }
}
