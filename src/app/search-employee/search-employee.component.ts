import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { LeaveService } from '../services/leave.service';
import { Leave } from '../models/leave.model';
import { Employee } from '../models/employee.model';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

@Component({
  selector: 'app-search-employee',
  templateUrl: './search-employee.component.html',
  styleUrls: ['./search-employee.component.css']
})
export class SearchEmployeeComponent implements OnInit {
  employeeId: number | null = null;
  employee: Employee | null = null;
  leaves: Leave[] = [];
  errorMessage: string | null = null;

  constructor(private userService: UserService, private leaveService: LeaveService) {}

  ngOnInit(): void {}

  searchEmployee(): void {
    if (this.employeeId !== null) {
      this.userService.getEmployeeInfo(this.employeeId).subscribe({
        next: (data) => {
          this.employee = data;
          this.errorMessage = null;

          if (this.employeeId !== null) {
            this.leaveService.getLeavesByEmployeeId(this.employeeId).subscribe({
              next: (leaveData) => {
                this.leaves = leaveData;
              },
              error: (leaveError) => {
                this.leaves = [];
              }
            });
          }
        },
        error: () => {
          this.errorMessage = 'Employee not found or an error occurred.';
          this.employee = null;
          this.leaves = [];
        }
      });
    } else {
      this.errorMessage = 'Please enter a valid Employee ID.';
      this.employee = null;
      this.leaves = [];
    }
  }

  generatePDF(): void {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Employee Details and Leave History', 10, 10);

    if (this.employee) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'normal');
      doc.text('Employee Details:', 10, 20);

      const details = [
        `Name: ${this.employee.firstName} ${this.employee.lastName}`,
        `Email: ${this.employee.email}`,
        `Department: ${this.employee.department}`,
        `Position: ${this.employee.position}`
      ];

      doc.setFontSize(12);
      details.forEach((detail, index) => {
        doc.text(detail, 10, 30 + (index * 10));
      });
      
    const lastDetailY = 30 + (details.length * 10);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Leave History:', 10, lastDetailY + 10);
    }


    const columns = ['Start Date', 'End Date', 'Type', 'Reason', 'Status'];


    const leavesTable = this.leaves.map((leave) => [
      leave.startDate,
      leave.endDate,
      this.mapLeaveType(leave.leaveTypeId),
      leave.reason,
      this.mapLeaveStatus(leave.status)
    ]);

    (doc as any).autoTable({
      head: [columns],
      body: leavesTable,
      startY: 70,
      margin: { horizontal: 10 },
      styles: {
        fontSize: 10,
        cellPadding: 2
      },
      headStyles: {
        fillColor: [0, 0, 0],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      bodyStyles: {
        valign: 'middle'
      }
    });

    doc.save(`${this.employee?.firstName}_Leave_History.pdf`);
  }


  mapLeaveType(leaveTypeId: number): string {
    switch (leaveTypeId) {
      case 0:
        return 'Casual Leave';
      case 1:
        return 'Sick Leave';
      case 2:
        return 'Maternity Leave';
      default:
        return 'Unknown';
    }
  }

  mapLeaveStatus(status: number): string {
    switch (status) {
      case 0:
        return 'Pending';
      case 1:
        return 'Approved';
      case 2:
        return 'Rejected';
      default:
        return 'Unknown';
    }
  }

}
