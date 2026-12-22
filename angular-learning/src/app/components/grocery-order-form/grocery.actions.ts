import { createAction, props } from '@ngrx/store';

export const sendNotification = createAction(
  '[Grocery] Send Notification',
  props<{ message: string }>(),
);
