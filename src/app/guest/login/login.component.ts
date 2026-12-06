import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMsg = '';

  constructor(private router: Router, private hospitalService: HospitalService) {}

  onLogin() {
    const trimmedEmail = this.email.trim().toLowerCase();
    if (!trimmedEmail) {
      this.errorMsg = 'Please enter your email address.';
      return;
    }

    // Rule: If email is admin@123 -> go to Admin page; any other Gmail/email -> go to User page
    if (trimmedEmail === 'admin@123') {
      this.hospitalService.setCurrentUser({ name: 'Hospital Admin', email: 'admin@123', role: 'admin' });
      this.router.navigate(['/admin/dashboard']);
    } else {
      const displayName = trimmedEmail.split('@')[0];
      this.hospitalService.setCurrentUser({ name: displayName, email: trimmedEmail, role: 'user' });
      this.router.navigate(['/user/book-appointment']);
    }
  }
}
