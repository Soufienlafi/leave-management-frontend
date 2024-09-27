import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

import jwt_decode from 'jwt-decode';




@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7218/api/users';

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { username, password });
  }

  storeToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  decodeToken(token: string): any {
    return jwtDecode(token);
  }

  getCurrentUser() {
    const token = this.getToken();
    if (!token) return null;

    const decodedToken = this.decodeToken(token);
    return {
      id: decodedToken.nameid,
      employeeId: decodedToken.nameid,
      isAdmin: decodedToken.role === 'Admin',
      isEmployee: decodedToken.role === 'Employee'
    };
  }

  signUp(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddEmployee`, user);
  }

}