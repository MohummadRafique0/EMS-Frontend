import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

interface LoginPayload {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8000/api'; // Laravel backend URL

  constructor(private http: HttpClient) {}

  // Login (Employee or Admin)
  login(payload: LoginPayload): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, payload);
  }

  // Logout
  logout(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`,
    });

    return this.http.post(`${this.baseUrl}/logout`, {}, { headers });
  }

  // Access protected route (optional test)
  getDashboard(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`,
    });

    return this.http.get(`${this.baseUrl}/dashboard`, { headers });
  }

  // Token management
  storeToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  clearToken(): void {
    localStorage.removeItem('auth_token');
  }
  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  register(name: string, email: string, password: string, position: string) {
    return this.http.post<any>('http://localhost:8000/api/employees', {
      name,
      email,
      password,
      position,
    });
  }

  setUser(user: any): void {
    this.userSubject.next(user);
  }
}
