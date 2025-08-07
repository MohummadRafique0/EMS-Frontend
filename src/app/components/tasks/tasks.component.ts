import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  templateUrl: './tasks.component.html',
  imports: [CommonModule],
})
export class TaskComponent implements OnInit {
  tasks: any[] = [];
  userId: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const user = localStorage.getItem('user');
    if (user) {
      const parsedUser = JSON.parse(user);
      this.userId = parsedUser.id;
      this.fetchTasks();
    }
  }

  fetchTasks(): void {
    this.http
      .get<any[]>(`http://localhost:8000/api/employee-tasks/${this.userId}`)
      .subscribe({
        next: (res) => {
          this.tasks = res || [];
        },
        error: (err) => {
          console.error('Error fetching tasks:', err);
        },
      });
  }

  markAsComplete(taskId: number): void {
    this.http
      .put(`http://localhost:8000/api/tasks/${taskId}/complete`, {}) // endpoint assumed
      .subscribe({
        next: () => {
          // Update task in UI immediately
          const task = this.tasks.find((t) => t.id === taskId);
          if (task) {
            task.status = 'completed';
          }
        },
        error: (err) => {
          console.error('Error updating task:', err);
        },
      });
  }
}
