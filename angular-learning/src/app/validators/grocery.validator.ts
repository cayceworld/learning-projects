import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function GroceryValidator(banned: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return banned.toLowerCase() === control.value?.toLowerCase()
      ? { kind: 'string', message: `Sorry, ${banned} is banned!` }
      : null;
  };
}
