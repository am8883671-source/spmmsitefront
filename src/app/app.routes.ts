import { Routes } from '@angular/router';

// Layouts
import { GuestLayoutComponent } from './layout/guest/guest-layout.component';
import { UserLayoutComponent } from './layout/user/user-layout.component';
import { AdminLayoutComponent } from './layout/admin/admin-layout.component';

// Guest Components
import { HomeComponent } from './guest/home/home.component';
import { AboutUsComponent } from './guest/about-us/about-us.component';
import { DepartmentsComponent } from './guest/departments/departments.component';
import { ContactUsComponent } from './guest/contact-us/contact-us.component';
import { RegisterComponent } from './guest/register/register.component';
import { LoginComponent } from './guest/login/login.component';

// User Components
import { BookAppointmentComponent } from './user/book-appointment/book-appointment.component';
import { MyAppointmentComponent } from './user/my-appointment/my-appointment.component';
import { DigitalPrescriptionComponent } from './user/digital-prescription/digital-prescription.component';
import { MedicalReportsComponent } from './user/medical-reports/medical-reports.component';
import { PatientFeedbackComponent } from './user/patient-feedback/patient-feedback.component';

// Admin Components
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManagePatientsComponent } from './admin/manage-patients/manage-patients.component';
import { ManageDepartmentComponent } from './admin/manage-department/manage-department.component';
import { ManageFeedbackComponent } from './admin/manage-feedback/manage-feedback.component';
import { ManageEnquiriesComponent } from './admin/manage-enquiries/manage-enquiries.component';

export const routes: Routes = [
  { path: '', redirectTo: 'guest/home', pathMatch: 'full' },

  // Guest Module Routes
  {
    path: 'guest',
    component: GuestLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'departments', component: DepartmentsComponent },
      { path: 'contact-us', component: ContactUsComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent }
    ]
  },

  // User (Patient) Module Routes
  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: '', redirectTo: 'book-appointment', pathMatch: 'full' },
      { path: 'book-appointment', component: BookAppointmentComponent },
      { path: 'my-appointment', component: MyAppointmentComponent },
      { path: 'digital-prescription', component: DigitalPrescriptionComponent },
      { path: 'medical-reports', component: MedicalReportsComponent },
      { path: 'patient-feedback', component: PatientFeedbackComponent }
    ]
  },

  // Admin Module Routes
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'manage-patients', component: ManagePatientsComponent },
      { path: 'manage-department', component: ManageDepartmentComponent },
      { path: 'manage-feedback', component: ManageFeedbackComponent },
      { path: 'manage-enquiries', component: ManageEnquiriesComponent }
    ]
  },

  { path: '**', redirectTo: 'guest/home' }
];
