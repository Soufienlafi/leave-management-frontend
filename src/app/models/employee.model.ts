export interface Employee {
  id: number;
  userName: string;
  password?: string;
  email: string;
  maxDaysAllowed: number;
  department: string;
  firstName: string;
  lastName: string;
  position: string;
  isAdmin: boolean;
  isEmployee: boolean;
  role: string;
  token: string;
}
