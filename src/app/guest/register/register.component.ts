import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  patient = {
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Male',
    bloodGroup: 'O+',
    password: ''
  };

  constructor(private hospitalService: HospitalService, private router: Router) {}

  onRegister() {
    if (!this.patient.name || !this.patient.email) return;
    this.hospitalService.registerUser(this.patient).subscribe(() => {
      alert('Registration Successful! Please login to continue.');
      this.router.navigate(['/guest/login']);
    });
  }
}
