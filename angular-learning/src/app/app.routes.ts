import { Routes } from '@angular/router';
import { GroceryOrderForm } from './components/grocery-order-form/grocery-order-form';
import { UserForm } from './components/user-form/user-form';
import { ProfileForm } from './components/profile-form/profile-form';
import { groceryGuard } from './grocery-guard';

export const routes: Routes = [
  { path: 'grocery', component: GroceryOrderForm, canActivate: [groceryGuard] },
  { path: 'user-form', component: UserForm },
  { path: 'nickname', component: ProfileForm },
  { path: '', redirectTo: 'grocery', pathMatch: 'full' },
];
