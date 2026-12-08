import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-addition',
  styleUrl: './addition.css',
  templateUrl: './addition.html',
})
export class Addition {
  num1:Number=0
  num2:Number=0
  result:Number=0

  AddNum(){
    this.result=Number(this.num1)+Number(this.num2)
  }

}
