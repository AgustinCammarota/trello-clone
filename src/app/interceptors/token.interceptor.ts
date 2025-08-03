import {HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpContext, HttpContextToken} from '@angular/common/http';
import {inject} from "@angular/core";
import {TokenService} from "../domains/login/services/token.service";
import {Observable, switchMap} from "rxjs";
import {AuthService} from "../domains/login/services/auth.service";

export const CHECK_TOKEN = new HttpContextToken<boolean>(() => false);

export function checkToken() {
  return new HttpContext().set(CHECK_TOKEN, true);
}

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(CHECK_TOKEN)) {
    const tokenService = inject(TokenService);
    const isVaLidToken = tokenService.isValidToken();

    if (isVaLidToken) {
      return addToken(req, next);
    } else {
      return refreshToken(req, next);
    }
  }

  return next(req);
};

const refreshToken = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const tokenService = inject(TokenService);
  const authService = inject(AuthService);
  const refreshToken = tokenService.getRefreshToken();
  const isVaLidRefreshToken = tokenService.isValidToken(true);

  if (refreshToken && isVaLidRefreshToken) {
    return authService.refreshToken(refreshToken)
        .pipe(
            switchMap(() => addToken(req, next))
        );
  }

  return next(req);
};

const addToken = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const tokenService = inject(TokenService);
  const accessToken = tokenService.getToken();

  if (accessToken) {
    const authRequest = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${accessToken}`)
    });
    return next(authRequest);
  }

  return next(req);
}
