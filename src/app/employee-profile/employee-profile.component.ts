import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service';
import { LeaveService } from '../services/leave.service';
import { Leave } from '../models/leave.model';
import { Employee } from '../models/employee.model';

@Component({
  selector: 'app-employee-profile',
  templateUrl: './employee-profile.component.html',
  styleUrls: ['./employee-profile.component.css']
})
export class EmployeeProfileComponent implements OnInit {
  employee: Employee | null = null;
  leaves: Leave[] = [];

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private leaveService: LeaveService
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      const employeeId = +idParam;
      this.userService.getEmployeeInfo(employeeId).subscribe(
        data => {
          this.employee = data;
          console.log('Employee data:', this.employee);
        },
        error => {
          console.error('Error fetching employee info:', error);
        }
      );


      this.leaveService.getLeavesByEmployeeId(employeeId).subscribe(
        data => {
          this.leaves = data;
        },
        error => {
          console.error('Error fetching leaves:', error);
        }
      );
    } else {
      console.error('Employee id not found');
    }
  }
}
