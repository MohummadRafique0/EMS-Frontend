import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  imports: [FormsModule, CommonModule],
})
export class LoginComponent {
  ngOnInit(): void {
    const user = localStorage.getItem('user');
    // if (user) {
    //   this.router.navigate(['/dashboard']);
    // }
  }
  email: string = '';
  password: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}
  
  goToRegister() {
    this.router.navigate(['/register']);
  }

  onLogin(): void {
    console.log('🔁 onLogin() called');
    this.isLoading = true;
    const payload = {
      email: this.email,
      password: this.password,
    };

    this.authService.login(payload).subscribe({
      next: (response) => {
        this.isLoading = false;
        const token = response.token; // assume Laravel returns { token: '...' }
        this.authService.storeToken(token);
        console.log('✅ Laravel Login Response:', response);
        localStorage.setItem('user', JSON.stringify(response.user));
        localStorage.setItem('role', JSON.stringify(response.user.role));
        this.errorMessage = '';
        if (response.user.role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        } else {
          this.router.navigate(['/employee-dashboard']);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Invalid email or password.';
        console.error('Login error:', err);
      },
    });
  }
}
