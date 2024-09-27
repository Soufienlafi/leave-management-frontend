import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  navigateToSignUp(): void {
    this.router.navigate(['/sign-up']);
  }

  onSubmit() {
    this.authService.login(this.username, this.password).subscribe(
      response => {
        this.authService.storeToken(response.token);
        console.log('User role:', response.isAdmin ? 'Admin' : response.isEmployee ? 'Employee' : 'User');

        if (response.isAdmin) {
          this.router.navigate(['/manage-leaves']);
        } else if (response.isEmployee) {
          this.router.navigate(['/employee-profile', response.id]);
        } else {
          this.router.navigate(['/leaves']);
        }
      },
      error => {
        alert('Login failed.');
        console.error(error);
      }
    );
  }

}
