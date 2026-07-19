import { createReducer, on } from '@ngrx/store';
import { sendNotification } from './grocery.actions';

export interface GroceryNotificationsState {
  messages: string[];
}

export const initialState: GroceryNotificationsState = {
  messages: [],
};

export const groceryReducer = createReducer(
  initialState,
  on(sendNotification, (state, { message }): GroceryNotificationsState => {
    return { messages: [...state.messages, message] };
  }),
);
