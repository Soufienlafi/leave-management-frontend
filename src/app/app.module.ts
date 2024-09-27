import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { LeavesComponent } from './leaves/leaves.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { RequestLeaveComponent } from './request-leave/request-leave.component';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ManageLeavesComponent } from './manage-leaves/manage-leaves.component';
import { EmployeeProfileComponent } from './employee-profile/employee-profile.component';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';

import { SearchEmployeeComponent } from './search-employee/search-employee.component';
import { LeaveTypePipe } from './pipes/leave-type.pipe';
import { LeaveStatusPipe } from './pipes/leave-status.pipe';
import { NgbDatepickerModule, NgbTimepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { AddEmployeeComponent } from './add-employee/add-employee.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessagesModule } from 'primeng/messages';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
import { AddAdminComponent } from './add-admin/add-admin.component';
import { UpdateAdminComponent } from './update-admin/update-admin.component';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LeavesComponent,
    RequestLeaveComponent,
    ManageLeavesComponent,
    EmployeeProfileComponent,
    NavbarComponent,
    SidebarComponent,
    EmployeeListComponent,
    SearchEmployeeComponent,
    LeaveTypePipe,
    LeaveStatusPipe,
    AddEmployeeComponent,
    UpdateProfileComponent,
    AddAdminComponent,
    UpdateAdminComponent

  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatToolbarModule,
    MatTableModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgbDatepickerModule,
    NgbTimepickerModule,
    NgxDatatableModule,
    TableModule,
    ToastModule,
    MessagesModule,
    CardModule,
    InputTextModule

  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
