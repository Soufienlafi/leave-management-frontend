import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  isAdmin = false;
  isEmployee = false;
  isSidebarRetracted = false;
  employeeId: number | null = null;


  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.isAdmin = currentUser.isAdmin;
      this.isEmployee = currentUser.isEmployee;
      this.employeeId = currentUser.id;

    }
  }

  toggleSidebar() {
    this.isSidebarRetracted = !this.isSidebarRetracted;
  }


}
