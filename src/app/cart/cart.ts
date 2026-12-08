import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Cartservice } from '../services/cartservice';

@Component({
  imports: [CommonModule],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cart:any[]=[];
  //constructor(private cartService:Cartservice){}
  private cartService=inject(Cartservice);
  getProduct(){
     return this.cartService.getProduct()
     .subscribe(res=>this.cart=res);
  }
  getSingleProduct(id:number){
       return this.cartService.getSingleProduct(id)
     .subscribe(res=>this.cart=res);
  }
  createProduct(){
     return this.cartService.createProduct()
     .subscribe(res=>this.cart=res);
  }
  updateProduct(id:number){
    return this.cartService.updateProduct(id)
     .subscribe(res=>this.cart=res);
  }
  deleteProduct(id:number){
    return this.cartService.deleteProduct(id)
     .subscribe(res=>this.cart=res);
  }
  updatePartiallyProduct(id:number){
    return this.cartService.updatePartiallyProduct(id)
     .subscribe(res=>this.cart=res);
  }
}
