import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../domains/login/services/token.service";

export const redirectGuard: CanActivateFn = (): boolean => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  const isValidToken = tokenService.isValidToken();

  if (isValidToken) {
    router.navigate(['/boards']);
  }

  return true;
};
