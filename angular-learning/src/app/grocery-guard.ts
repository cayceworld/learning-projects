import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Nickname } from './services/nickname';

export const groceryGuard: CanActivateFn = (route, state) => {
  const session = inject(Nickname);
  const router = inject(Router);

  if (session.nickname()) {
    return true;
  }

  return router.createUrlTree(['/nickname']);
};
