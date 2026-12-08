import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule,FormsModule],
  selector: 'app-apipractice',
  styleUrl: './apipractice.css',
  templateUrl: './apipractice.html',
})
export class Apipractice {
  private apiurl="http://localhost:3001/posts";
  token='';
  responseData:any[]=[];

  id:number=0
  name:string=''
  email:string=''
  address:string=''
  result:string=''

  private http=inject(HttpClient);
  private cd=inject(ChangeDetectorRef);

  getHeaders(){
    return new HttpHeaders({
      'Content-type':'application/json'
    });
  }

  createProduct(){
     this.http.post(this.apiurl,{
      "id":this.id,
      "name":this.name,
      "email":this.email,
      "address":this.address
      },
      {headers:this.getHeaders()})
      .subscribe(res=>{this.result='record added successfully';
        this.getUserDetails();
      });  
    }
  findProduct(id:number){
    this.http.get<any>(`${this.apiurl}/${id}`)
    .subscribe({
      next:(res)=>{
        this.id=res.id,
        this.name=res.name,
        this.email=res.email,
        this.address=res.address;

        this.cd.detectChanges();
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  updateProduct(){
    this.http.put(`${this.apiurl}/${this.id}`,{
      name:this.name,
      email:this.email,
      address: this.address
    },{headers:this.getHeaders()})
    .subscribe(res=>{this.result='record modified successfully';
      this.getUserDetails();});
  }
  deleteProduct(id:number){
  const confirmdelete=confirm(`are you sur want to delete record with id ${id}?`);
  if(confirmdelete){
      this.http.delete(`${this.apiurl}/${id}`).subscribe(res=>{this.result="record deleted successfully";
        this.getUserDetails();
      });
  }
  }
  getUserDetails(){
     this.http.get<any[]>(this.apiurl)
     .subscribe({
      next:(res)=>{
        this.responseData=res;
        this.cd.detectChanges();
      },
      error:(err)=>{console.log(err)}
     });
  }
}
