import { Injectable } from '@angular/core';
import { HttpClient ,HttpHeaders  } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Leave } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = 'https://localhost:7218/api/leaves';

  constructor(private http: HttpClient, private authService: AuthService) { }

   private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getLeaves(): Observable<Leave[]> {
    return this.http.get<Leave[]>(this.apiUrl);
  }

  requestLeave(leaveRequest: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, leaveRequest);
  }

   approveLeave(id: number): Observable<any>{
        return this.http.post(`${this.apiUrl}/approve/${id}`,{});

  }


  rejectLeave(id : number ): Observable<any>{
    return this.http.post(`${this.apiUrl}/reject/${id}`,{});
  }

  getLeavesByEmployeeId(employeeId: number): Observable<Leave[]> {
    return this.http.get<Leave[]>(`${this.apiUrl}/employee/${employeeId}`);
  }

}
