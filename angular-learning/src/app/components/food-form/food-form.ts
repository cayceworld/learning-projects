import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// template driven form
@Component({
  selector: 'app-food-form',
  imports: [FormsModule],
  templateUrl: './food-form.html',
  styleUrl: './food-form.css',
})
export class FoodForm {
  favoriteFood: string = '';
}
