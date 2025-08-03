import { Injectable } from '@angular/core';
import { getCookie, setCookie, removeCookie } from 'typescript-cookie';
import { jwtDecode, JwtPayload } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }


  saveToken(token: string): void {
    setCookie('token-trello', token, { expires: 10, path: '/' });
  };

  getToken(): string | undefined {
    return getCookie('token-trello');
  };

  removeToken(): void {
    removeCookie('token-trello');
  };

  saveRefreshToken(token: string): void {
    setCookie('refresh-token-trello', token, { expires: 10, path: '/' });
  };

  getRefreshToken(): string | undefined {
    return getCookie('refresh-token-trello');
  };

  removeRefreshToken(): void {
    removeCookie('refresh-token-trello');
  };

  isValidToken(refreshToken = false): boolean {
    const token = refreshToken ? this.getRefreshToken() : this.getToken();

    if (!token) {
      return false;
    }

    const decodeToken = jwtDecode<JwtPayload>(token);

    if (decodeToken && decodeToken?.exp) {
      const tokenDate = new Date();
      tokenDate.setUTCSeconds(decodeToken.exp);

      const today = new Date();

      return tokenDate.getTime() > today.getTime();
    }

    return false;
  }
}
