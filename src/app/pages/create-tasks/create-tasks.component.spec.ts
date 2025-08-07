import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-tasks.component.html',
  styleUrls: ['./create-tasks.component.css'], // fixed typo: was `styleUrl`
})
export class CreateTasksComponent implements OnInit {
  employees: any[] = [];
  taskStats: any[] = [];

  form = {
    title: '',
    description: '',
    due_date: '',
    employee_id: '',
    category: '',
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadEmployeeTaskStats();
  }

  loadEmployees() {
    this.http.get('http://localhost:8000/api/employees').subscribe({
      next: (res: any) => {
        this.employees = res;
      },
      error: (err) => {
        console.error('Failed to load employees', err);
      },
    });
  }

  loadEmployeeTaskStats() {
    this.http
      .get('http://localhost:8000/api/admin/employee-task-summary')
      .subscribe({
        next: (res: any) => {
          this.taskStats = res;
        },
        error: (err) => {
          console.error('Failed to load task stats', err);
        },
      });
  }

  createTask() {
    this.http.post('http://localhost:8000/api/tasks', this.form).subscribe({
      next: () => {
        this.form = {
          title: '',
          description: '',
          due_date: '',
          employee_id: '',
          category: '',
        };
        this.loadEmployeeTaskStats();
        alert('✅ Task created successfully');
      },
      error: (err) => {
        console.error(err);
        alert('❌ Failed to create task');
      },
    });
  }
}
