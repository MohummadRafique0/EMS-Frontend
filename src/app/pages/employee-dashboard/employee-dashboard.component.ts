import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { HeaderComponent } from '../../components/header/header.component';
import { TaskComponent } from '../../components/tasks/tasks.component';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true, // ✅ required for standalone apps
  templateUrl: './employee-dashboard.component.html',
  imports: [HeaderComponent, TaskComponent],
})
export class EmployeeDashboardComponent implements OnInit {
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
