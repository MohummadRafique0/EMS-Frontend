import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class RegisterComponent implements OnInit {
  name: string = '';
  email: string = '';
  password: string = '';
  isLoading: boolean = false;
  position: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}
  
  goToLogin() {
    this.router.navigate(['/']);
  }

  ngOnInit(): void {
    const user = localStorage.getItem('user');
    if (user) {
      this.router.navigate(['//employee-dashboard']);
    }
  }

  onRegister(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // ✅ Call Laravel register API via AuthService
    this.authService
      .register(this.name, this.email, this.password, this.position)
      .subscribe({
        next: (res) => {
          this.isLoading = false;

          // ✅ Save response (adjust if response structure differs)
          localStorage.setItem('user', JSON.stringify(res.user || res));
          this.authService.setUser(res.user || res);

          // ✅ Navigate to dashboard
          this.router.navigate(['/employee-dashboard']);
        },
        error: (err) => {
          this.isLoading = false;

          // ✅ Show specific error if Laravel returns 422
          if (err.status === 422) {
            this.errorMessage = err.error.message || 'Validation failed.';
          } else {
            this.errorMessage = 'Registration failed. Try again.';
          }

          console.error(err);
        },
      });
  }
}
