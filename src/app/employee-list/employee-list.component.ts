import { Component, OnInit, ViewChild } from '@angular/core';
import { UserService } from '../services/user.service';
import { Employee } from '../models/employee.model';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  searchTerm: string = '';
  errorMessage: string = '';

  @ViewChild('dt') table!: Table;
  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.userService.getAllEmployees().subscribe(
      (data) => {
        this.employees = data;
      },
      (error) => {
        this.errorMessage = 'Failed to load employees';
        console.error('Error loading employees', error);
      }
    );
  }

  applyFilter(event: any) {
    this.table.filterGlobal(this.searchTerm, 'contains');
  }
}
