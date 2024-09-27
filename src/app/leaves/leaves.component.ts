import { Component, OnInit } from '@angular/core';
import { LeaveService } from '../services/leave.service';
import { Leave } from '../models/leave.model';

@Component({
  selector: 'app-leaves',
  templateUrl: './leaves.component.html',
  styleUrls: ['./leaves.component.css']
})
export class LeavesComponent implements OnInit {
  leaves: Leave[] = [];
  displayedColumns: string[] = ['id', 'employeeId', 'startDate', 'endDate', 'status', 'type'];

  constructor(private leaveService: LeaveService) { }

  ngOnInit(): void {
    this.leaveService.getLeaves().subscribe((data: Leave[]) => {
      this.leaves = data;
    });
  }
}
