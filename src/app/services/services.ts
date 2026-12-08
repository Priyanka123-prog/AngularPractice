import { Component } from '@angular/core';
import { User } from './user';
import { Productservice } from './productservice';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-services',
  styleUrl: './services.css',
  templateUrl: './services.html',
})
export class Services {
  name:string="";
  products:any[]=[];
  constructor(private userService:User,private productService:Productservice){
    this.name=this.userService.getUserName();
    this.productService.getProducts()
    .subscribe(data=>{
      this.products=data;
    });
  }
  changeName(){
    this.userService.setUserName("Rahul");
    this.name=this.userService.getUserName();
  }
}
