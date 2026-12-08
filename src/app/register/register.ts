import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,CommonModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  user:any ={
    fullName:'',
    email:'',
    mobile:'',
    password:'',
    confirmPassword:'',
    dob:'',
    technology:'',
    experience:'',
    file:null
  };
  technologies=[
    'Angular',
    'Java',
    'Python',
    'React',
    'Spring boot',
    'ASP.NET core'
  ];
  experiences=[
    'Fresher',
    '0-1 years',
    '1-2 years',
    '2-3 years',
    '3-5 years',
    '5+ years'
  ];
  onFileChange(event:any){
     this.user.file = event.target.files[0]
  }
  onSubmit(){
   console.log(this.user);
   alert("Registration Successful");
  }
}
