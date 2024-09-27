import { Component, OnInit } from '@angular/core';
import { LeaveService } from '../services/leave.service';
import { Leave } from '../models/leave.model';

@Component({
  selector: 'app-manage-leaves',
  templateUrl: './manage-leaves.component.html',
  styleUrls: ['./manage-leaves.component.css']
})
export class ManageLeavesComponent implements OnInit {
  leaves: Leave[] = [];
  filteredLeaves: Leave[] = [];
  searchTerm: string = '';

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves(): void {
    this.leaveService.getLeaves().subscribe(data => {
      this.leaves = data;
      this.filteredLeaves = data; 
    });
  }

  applyFilter(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value.toLowerCase();

    this.filteredLeaves = this.leaves.filter(leave =>
      leave.id.toString().includes(this.searchTerm) ||
      leave.employeeId.toString().includes(this.searchTerm)
    );
  }

  approveLeave(id: number): void {
    this.leaveService.approveLeave(id).subscribe(() => {
      alert('Leave approved successfully!');
      this.loadLeaves();
    }, error => {
      alert('Failed to approve leave.');
      console.error(error);
    });
  }

  rejectLeave(id: number): void {
    this.leaveService.rejectLeave(id).subscribe(() => {
      alert('Leave rejected successfully!');
      this.loadLeaves();
    }, error => {
      alert('Failed to reject leave.');
      console.error(error);
    });
  }
}
