import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  private readonly fb = inject(FormBuilder);

  signupForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    age: ['', [Validators.required, Validators.min(18)]],
  });

  logFields(): void {
    console.log(this.signupForm);
  }
}
