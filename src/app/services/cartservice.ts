import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cartservice {
     private apiurl="https://gorest.in/public/v2/users";
    //constructor(private http:HttpClient){}
    private http =inject(HttpClient);
    postData = {
        name: "Priyanka thorat",
        email: "priya234567@example.com",
        gender: "female",
        status: "active"
    };
    getHeaders(){
        return new HttpHeaders({
         'Content-Type':'application/json',
         'Authorization': 'Bearer YOUR_TOKEN'
        });
    }
    getProduct():Observable<any>{
       return this.http.get(this.apiurl,{headers:this.getHeaders()});
    }
    getSingleProduct(id:number):Observable<any>{
       return this.http.get(`${this.apiurl}/${id}`,{headers:this.getHeaders()});
       
    }
    createProduct() :Observable<any>{
       return this.http.post(this.apiurl,this.postData,{headers:this.getHeaders()});
    }
    updateProduct(id:number) :Observable<any>{
       return this.http.put(`${this.apiurl}/${id}`,this.postData,{headers:this.getHeaders()});
    }
    deleteProduct(id:number):Observable<any>{
      return this.http.delete(`${this.apiurl}/${id}`,{headers:this.getHeaders()});
    }
    updatePartiallyProduct(id:number):Observable<any>{
     return this.http.put(`${this.apiurl}/${id}`,this.postData,{headers:this.getHeaders()});
    }
}
