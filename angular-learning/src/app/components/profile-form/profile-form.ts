import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { Unless } from '../../directives/unless';
import { Highlight } from '../../directives/highlight';
import { Nickname } from '../../services/nickname';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule, JsonPipe, FormsModule, Unless, Highlight],
  hostDirectives: [Highlight],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css',
})
export class ProfileForm {
  private fb = inject(FormBuilder);
  private nc = inject(Nickname);

  nickname = this.nc.nickname;

  form = this.fb.group({
    name: ['', Validators.required],
  });

  pickRandom() {
    this.nc.pickRandom();
  }

  protected readonly Boolean = Boolean;
}
