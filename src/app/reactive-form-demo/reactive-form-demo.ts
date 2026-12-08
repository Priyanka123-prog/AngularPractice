import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-form-demo',
  styleUrl: './reactive-form-demo.css',
  templateUrl: './reactive-form-demo.html',
})
export class ReactiveFormDemo {
  form =new FormGroup({
    email:new FormControl('',[Validators.required,Validators.email])
  });
  info(){
    alert(`Email id is: ${this.form.value.email} `);
  }
  addForm =new FormGroup({
    num1:new FormControl('',[Validators.required]),
    num2:new FormControl('',[Validators.required])
  });
  result:number=0;
  calculate(){
    const n1=Number(this.addForm.value.num1);
    const n2=Number(this.addForm.value.num2);
    this.result=n1+n2;
    alert(this.result);
  }
}
