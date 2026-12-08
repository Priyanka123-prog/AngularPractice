import { HttpClient } from '@angular/common/http';
import { Injectable, inject  } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root',
})
export class Productservice {
    private apiurl="https://jsonplaceholder.typicode.com/posts";
    private http = inject(HttpClient);
    getProducts():Observable<any>{
        return this.http.get(this.apiurl);
    }
    
}
