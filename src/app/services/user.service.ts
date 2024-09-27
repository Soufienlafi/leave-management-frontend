import { Injectable } from '@angular/core';
import { HttpClient , HttpHeaders  } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7218/api/users';

  constructor(private http: HttpClient) { }


  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/employees`);
  }

  getEmployeeInfo(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${employeeId}`);
  }

  searchEmployeeByName(name: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/username/${name}`);
  }

  addEmployee(employee: Omit<Employee, 'isAdmin' | 'isEmployee' | 'role' | 'token' | 'id'>): Observable<any> {
    return this.http.post(`${this.apiUrl}/employee`, employee);
  }


  updateEmployee(id: number, updatedEmployee: Partial<Omit<Employee, 'isAdmin' | 'isEmployee' | 'role' | 'token'>>): Observable<Employee> {
    return this.http.put<Employee>(`https://localhost:7218/api/users/update-employee/${id}`, updatedEmployee);
  }

  addAdmin(admin: any): Observable<any> {
    return this.http.post('https://localhost:7218/api/users/admin', admin);
  }

  updateAdmin(id: number, admin: any): Observable<any> {
    return this.http.put<any>(`https://localhost:7218/api/users/update-admin/${id}`, admin);
  }
}
