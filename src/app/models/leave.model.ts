import { LeaveStatus } from "./leave-status.model";

export interface Leave {
    id: number;
    employeeId: number;
    status: LeaveStatus;
    type: string;
    startDate: string;
    leaveTypeId: number; 
    endDate: string;
    reason: string;
}
