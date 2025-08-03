import {inject, Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";

import { environment } from "../../../../environments/environment";
import {BehaviorSubject, catchError, Observable, of, pluck, switchMap, tap} from "rxjs";
import {TokenService} from "./token.service";
import {ResponseLogin} from "../interfaces";
import {User} from "../../board/interfaces/user.interface";
import {checkToken} from "../../../interceptors/token.interceptor";

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private apiUrl: string = environment.API_URL;
  private http: HttpClient = inject(HttpClient);
  private tokenService: TokenService = inject(TokenService);
  private user$ = new BehaviorSubject<User | null>(null);

  login(email: string, password: string): Observable<any> {
    return this.http.post<ResponseLogin>(`${this.apiUrl}/api/v1/auth/login`, {
      email,
      password
    }).pipe(
        tap((resp) => {
          this.tokenService.saveToken(resp.access_token);
          this.tokenService.saveRefreshToken(resp.refresh_token)
        })
    );
  };

  logout(): void {
    this.tokenService.removeToken();
    this.tokenService.removeRefreshToken();
  };

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/v1/auth/register`, {
      name,
      email,
      password
    });
  };

  registerAndLogin(name: string, email: string, password: string) {
    return this.register(name, email, password)
        .pipe(
            switchMap(() => this.login(email, password))
        );
  };

  isAvailable(email: string): Observable<any> {
    return this.http.post<Observable<boolean>>(`${this.apiUrl}/api/v1/auth/is-available`, {
      email
    }).pipe(
        catchError(() => of({ isAvailable: false })),
        pluck('isAvailable')
    );
  };

  recovery(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/v1/auth/recovery`, {
      email
    });
  };

  changedPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/v1/auth/change-password`, {
      newPassword,
      token
    });
  }

  getProfile(): Observable<User | null> {
    const token = this.tokenService.getToken();

    if (!this.user$.getValue()) {
      return this.http.get<User>(`${this.apiUrl}/api/v1/auth/profile`, {
        context: checkToken()
      }).pipe(
          catchError(() => of(null)),
          tap(response => this.user$.next(response))
      );
    }

    return this.user$.asObservable();
  }

  refreshToken(refreshToken: string) {
    return this.http.post<ResponseLogin>(`${this.apiUrl}/api/v1/auth/refresh-token`, {
      refreshToken
    }).pipe(
        tap((resp) => {
          this.tokenService.saveToken(resp.access_token);
          this.tokenService.saveRefreshToken(resp.refresh_token)
        })
    );;
  }
}
