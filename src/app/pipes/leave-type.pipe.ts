import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'leaveType'
})
export class LeaveTypePipe implements PipeTransform {

  transform(value: number): string {
    switch (value) {
      case 0: return 'Casual Leave';
      case 1: return 'Sick Leave';
      case 2: return 'Maternity Leave';
      default: return 'Unknown Leave Type';
    }
  }
}
