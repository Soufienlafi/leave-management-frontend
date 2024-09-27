import { Component } from '@angular/core';
import { LeaveService } from '../services/leave.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-request-leave',
  templateUrl: './request-leave.component.html',
  styleUrls: ['./request-leave.component.css']
})
export class RequestLeaveComponent {
  leaveRequest = {
    id: 0,
    employeeId: 1,
    status: 0,
    type: '',
    startDate: { year: 0, month: 0, day: 0 }, // Use date object for the date picker
    endDate: { year: 0, month: 0, day: 0 },
    reason: ''
  };

  constructor(
    private leaveService: LeaveService,
    private authService: AuthService
  ) {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.leaveRequest.employeeId = currentUser.employeeId;
    }
  }

  // Helper method to convert NgbDateStruct to ISO date string
  private formatDateToISO(date: { year: number, month: number, day: number }): string {
    const dateObj = new Date(date.year, date.month - 1, date.day); // month is 0-based
    return dateObj.toISOString(); // Convert to ISO string
  }

  onSubmit() {
    // Convert NgbDateStruct to ISO string before submitting
    const formattedStartDate = this.formatDateToISO(this.leaveRequest.startDate);
    const formattedEndDate = this.formatDateToISO(this.leaveRequest.endDate);

    // Update leaveRequest with formatted dates
    const leaveRequestToSubmit = {
      ...this.leaveRequest,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
    };

    this.leaveService.requestLeave(leaveRequestToSubmit).subscribe(
      response => {
        alert('Leave request submitted successfully!');
      },
      error => {
        alert('There was an error submitting your leave request.');
        console.error(error);
      }
    );
  }
}
