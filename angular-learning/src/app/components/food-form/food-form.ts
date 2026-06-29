import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

// template driven form
@Component({
  selector: 'app-food-form',
  imports: [FormsModule],
  templateUrl: './food-form.html',
  styleUrl: './food-form.css',
})
export class FoodForm {
  favoriteFood: string = '';

  logFood(value: NgModel):void{
    console.log(value.value);
  }

}
