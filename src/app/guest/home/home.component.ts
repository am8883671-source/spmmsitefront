import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  highlights = [
    { icon: '🚑', title: '24/7 Emergency & Trauma', desc: 'Rapid response ambulances, trauma surgeons, and round-the-clock ICU care.' },
    { icon: '👨‍⚕️', title: '50+ Specialist Doctors', desc: 'Experienced super-specialists across Cardiology, Neurology, Orthopedics, and Pediatrics.' },
    { icon: '🔬', title: 'Modern Diagnostics & Lab', desc: 'High-precision MRI, CT Scan, Digital X-Ray, and NABL-accredited pathology labs.' },
    { icon: '💊', title: 'Digital Health Records', desc: 'Instant online appointment booking, digital prescriptions, and downloadable lab reports.' }
  ];

  stats = [
    { number: '25,000+', label: 'Happy Patients Treated' },
    { number: '55+', label: 'Expert Specialists' },
    { number: '18', label: 'Medical Departments' },
    { number: '24/7', label: 'Emergency & ICU Support' }
  ];
}
