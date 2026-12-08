import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isActive } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  student={
    name:'',
    gender:'',
    isActive:false,
    email:'',
    course:'',
    skills:[] as string[]
  };
  result:string='';
  onSubmit(form:any){
    this.result=
    `Name:${this.student.name},`+
    `Gender:${this.student.gender},`+
    `Active:${this.student.isActive ?'Yes':'No'},`+
    `Course:${this.student.course},`+
    `Skills:${this.student.skills.join(',')}`;
  }
}
