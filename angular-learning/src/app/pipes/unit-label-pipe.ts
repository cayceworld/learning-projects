import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'unitLabel',
})
export class UnitLabelPipe implements PipeTransform {
  transform(value: string, unit: string): string {
    return value + ' ' + unit;
  }
}
