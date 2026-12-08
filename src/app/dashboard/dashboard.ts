import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private router=inject(Router);
  token=localStorage.getItem('token');
  logout(){
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }
}
