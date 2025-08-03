import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../domains/login/services/token.service";

export const authGuard: CanActivateFn = (): boolean => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  const isValidToken = tokenService.isValidToken(true);

  if (!isValidToken) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
