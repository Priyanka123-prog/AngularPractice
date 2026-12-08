import { Component, inject } from '@angular/core';
import { Authservice } from '../services/authservice';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule,FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  username='';
  password='';
  errorMessage='';
  loading=false;
  private authService = inject(Authservice);
  private router = inject(Router);
  verifyLogin(){
    this.loading=true;
    this.errorMessage='';
    this.authService.login(this.username,this.password)
    .subscribe({
      next:(res)=>{
        this.loading=false;
        if(res?.token){
          localStorage.setItem('token',res.token)
          this.router.navigate(['/dashboard']);
        }
        else{
           this.errorMessage="invalid user or password";
           console.log("error: "+this.errorMessage);
        }
       
      },
      error:(err)=>{
          this.loading=false;
          this.errorMessage="invalid user or password";
          console.log("exception :"+this.errorMessage+" "+err);
      }
    });
  }
}
