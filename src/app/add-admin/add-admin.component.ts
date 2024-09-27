import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-add-admin',
  templateUrl: './add-admin.component.html',
  styleUrls: ['./add-admin.component.css']
})
export class AddAdminComponent {
  admin = {
    userName: '',
    password: '',
    email: '',
    maxDaysAllowed: 25,
    role: 'Admin'
  };

  constructor(private userService: UserService, private router: Router) {}

  onSubmit(): void {
    this.userService.addAdmin(this.admin).subscribe(
      (response) => {
        console.log('Admin added successfully:', response);
        alert('Admin added');
      },
      (error) => {
        console.error('Error adding admin:', error);
        alert('Somthig went wrong! check the info');
      }
    );
  }
}
