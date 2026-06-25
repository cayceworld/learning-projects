import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';

const nicknameDataBase:string[] = ['egorik', 'dimonchik', 'dashulik', 'preseller'];

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule, JsonPipe, FormsModule],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css',
})

export class ProfileForm {
  private fb: FormBuilder = new FormBuilder();
  nickname = '';

  form = this.fb.group({
    name: ['', Validators.required],
  });

  pickRandom(){
    const randomIndex = Math.floor(Math.random() * nicknameDataBase.length);
    this.nickname = nicknameDataBase[randomIndex];
  }
}
