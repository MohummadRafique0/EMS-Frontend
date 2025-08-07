import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {
  userName: string = 'Employee';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.userName = user.name || 'Employee'; // fallback if name not found
    }
  }

  handleLogout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/']);

  }
}
