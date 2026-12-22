import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GroceryNotificationsState } from './grocery.reducer';

export const groceryNotificationsState =
  createFeatureSelector<GroceryNotificationsState>('grocery');

export const notificationsTotal = createSelector(
  groceryNotificationsState,
  (state: GroceryNotificationsState): number => state.messages.length,
);

export const notifications = createSelector(
  groceryNotificationsState,
  (state: GroceryNotificationsState): string[] => state.messages,
);
