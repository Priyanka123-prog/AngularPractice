import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { About } from './about/about';


@Component({
  imports: [RouterOutlet, RouterLink, Welcome, About],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-project');
  name:string="priyanka"
  email:string="abc@gmail.com"

  getMsg(){
    return "hello world"
  }
  display(){
    alert("hello welcome everyone")
  }
}
