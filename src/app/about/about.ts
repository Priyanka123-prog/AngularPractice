import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipe } from '../reverse-pipe';

@Component({
  imports: [CommonModule,ReversePipe],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  isLoggedin:boolean=true;
  isActive:boolean=false;
  hasError:boolean=true;
  isSubmit:boolean=false;
  name:string="virat";
  amount:number=50000;
  today:Date=new Date();
  pi:number=3.14986566;
  courses=['C','C++','JAVA','.NET'];
  role:string='admin';
  changeState(){
    this.isLoggedin =!this.isLoggedin;
  }
  changeRole(r:string){
      this.role=r;
  }

}
