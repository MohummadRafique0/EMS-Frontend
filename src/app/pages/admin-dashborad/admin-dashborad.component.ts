import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { CreateTasksComponent } from '../create-tasks/create-tasks.component';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-admin-dashborad',
  standalone: true,
  imports: [HeaderComponent, CreateTasksComponent],
  templateUrl: './admin-dashborad.component.html',
  styleUrl: './admin-dashborad.component.css',
})
export class AdminDashboradComponent {
  userData: any = null;
  tasks: any[] = [];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('user');
    if (!user) {
      this.router.navigate(['/']);
      return;
    }

    this.userData = JSON.parse(user);
  }
}
