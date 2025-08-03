import {inject, Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {environment} from "../../../../environments/environment";
import {User} from "../../board/interfaces/user.interface";
import {checkToken} from "../../../interceptors/token.interceptor";

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private http = inject(HttpClient);
  private apiUrl = environment.API_URL;

  constructor() { }

  getUsers(): Observable<any> {
    return this.http.get<User>(`${this.apiUrl}/api/v1/users`,
        {
            context: checkToken()
        });
  };
}
