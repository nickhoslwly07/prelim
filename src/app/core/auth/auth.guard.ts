import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const env = typeof window === 'undefined' ? 'server' : 'browser';

  // Allow all navigation on the server so SSR/prerender
  // does not force logout based on missing browser storage.
  if (env === 'server') {
    return true;
  }

  const auth = inject(AuthService);
  const router = inject(Router);

  auth.restoreFromStorage();

  if (auth.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

