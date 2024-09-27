import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Employee } from '../models/employee.model';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {
  employee: Employee = {
    id: 0,
    userName: '',
    password: '',
    email: '',
    maxDaysAllowed: 25,
    department: '',
    firstName: '',
    lastName: '',
    position: '',
    isAdmin: false,
    isEmployee: true,
    token: '',
    role :''
  };

  constructor(private userService: UserService) {}

  onSubmit() {
    this.userService.addEmployee(this.employee).subscribe(
      response => {
        console.log('Employee added successfully:', response);
        alert('Employee added!');
      },
      error => {
        console.error('Error adding employee:', error);
        alert('Failed to add employee.');
      }
    );
  }
}
