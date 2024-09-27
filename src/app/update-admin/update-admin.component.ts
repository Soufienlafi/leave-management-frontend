import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-update-admin',
  templateUrl: './update-admin.component.html',
  styleUrls: ['./update-admin.component.css']
})
export class UpdateAdminComponent {
  admin = {
    userName: '',
    password: '',
    email: '',
    maxDaysAllowed: 25,
    role: 'Admin'
  };

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id) {
      this.userService.updateAdmin(currentUser.id, this.admin).subscribe(
        (response) => {
          console.log('Admin updated successfully:', response);
          alert('Admin updated');
         
        },
        (error) => {
          console.error('Error updating admin:', error);
          alert('Something went wrong! Check the info');
        }
      );
    } else {
      console.error('Current user ID not available.');
    }
  }
}
