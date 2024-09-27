import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/employee.model';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.css']
})
export class UpdateProfileComponent implements OnInit {
  employee: Employee | null = null;
  constructor(private userService: UserService, private authService: AuthService) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      const employeeId = currentUser.id;
      this.userService.getEmployeeInfo(employeeId).subscribe(
        (data) => {
          this.employee = data;
        },
        (error) => {
          console.error('Error fetching employee data:', error);
        }
      );
    } else {
      console.error('User not logged in.');
    }
  }

  onSubmit(): void {
    if (this.employee) {
      const updatedEmployee = { ...this.employee };

      console.log('Updated employee data:', updatedEmployee);

      if (!updatedEmployee.password || updatedEmployee.password.trim() === '') {
        updatedEmployee.password = this.employee.password;
      }

      console.log('Final employee data sent:', updatedEmployee);

      this.userService.updateEmployee(updatedEmployee.id, updatedEmployee).subscribe(
        (response) => {
          console.log('Profile updated successfully');
        },
        (error) => {
          console.error('Error updating profile:', error);
        }
      );
    } else {
      console.error('Employee data is not loaded.');
    }
  }

}
