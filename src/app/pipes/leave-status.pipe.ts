import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'leaveStatus'
})
export class LeaveStatusPipe implements PipeTransform {

  transform(value: number): string {
    switch(value) {
      case 0: return 'Pending';
      case 1: return 'Approved';
      case 2: return 'Rejected';
      default: return 'Unknown';
    }
  }
}
