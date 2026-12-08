import { CommonModule } from '@angular/common';
import { Component,OnInit,inject } from '@angular/core';
import { Productservice } from '../services/productservice';

@Component({
  imports: [CommonModule],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  products:any[]=[];
  //private productService = inject(Productservice);
  constructor(private productService:Productservice){
     this.productService.getProducts()
    .subscribe(data=>{
      this.products=data;
    });
  }
  
}
