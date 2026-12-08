import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Authservice {
    private loginurl="https://fakestoreapi.com/auth/login";
    private http= inject(HttpClient);

    login(username:string,password:string):Observable<any>{
        const body={
            username:username,
            password:password
        };
        return this.http.post(this.loginurl,body);
    }
}
