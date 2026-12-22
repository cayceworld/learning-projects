import { Injectable, Service, signal } from '@angular/core';

const nicknameDataBase: string[] = ['egorik', 'dimonchik', 'dashulik', 'preseller'];

@Injectable({
  providedIn: 'root',
})
export class Nickname {
  public nickname = signal('');

  public pickRandom() {
    const randomIndex = Math.floor(Math.random() * nicknameDataBase.length);
    this.nickname.set(nicknameDataBase[randomIndex]);
  }
}
