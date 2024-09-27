import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { LeavesComponent } from './leaves/leaves.component';
import { RequestLeaveComponent } from './request-leave/request-leave.component';
import { ManageLeavesComponent } from './manage-leaves/manage-leaves.component';
import { AuthGuard } from './services/authGard';
import { EmployeeProfileComponent } from './employee-profile/employee-profile.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { SearchEmployeeComponent } from './search-employee/search-employee.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
import { AddEmployeeComponent } from './add-employee/add-employee.component';
import { AddAdminComponent } from './add-admin/add-admin.component';
import { UpdateAdminComponent } from './update-admin/update-admin.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'leaves', component: LeavesComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'request-leave', component: RequestLeaveComponent, canActivate: [AuthGuard] },
  { path: 'manage-leaves', component: ManageLeavesComponent, canActivate: [AuthGuard] },
  { path: 'employee-profile/:id', component: EmployeeProfileComponent, canActivate: [AuthGuard] },
  { path: 'employees-list', component: EmployeeListComponent, canActivate: [AuthGuard] },
  { path: 'search-Employee', component: SearchEmployeeComponent, canActivate: [AuthGuard] },
  { path: 'update-profile', component: UpdateProfileComponent, canActivate: [AuthGuard] },
  {path : 'add-employee' , component : AddEmployeeComponent , canActivate : [AuthGuard]},
  { path: 'add-admin', component: AddAdminComponent  , canActivate : [AuthGuard]},
  { path: 'update-admin/:id', component: UpdateAdminComponent , canActivate : [AuthGuard] },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
   exports: [RouterModule]
})
export class AppRoutingModule { }
