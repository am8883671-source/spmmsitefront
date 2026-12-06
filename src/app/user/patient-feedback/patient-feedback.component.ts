import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-patient-feedback',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './patient-feedback.component.html',
  styleUrls: ['./patient-feedback.component.css']
})
export class PatientFeedbackComponent implements OnInit {
  feedback = {
    patientName: '',
    patientEmail: '',
    department: 'Cardiology & Heart Care',
    rating: 5,
    comments: ''
  };
  submitted = false;

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    const user = this.hospitalService.getCurrentUser();
    if (user) {
      this.feedback.patientName = user.name;
      this.feedback.patientEmail = user.email;
    }
  }

  submitFeedback() {
    if (!this.feedback.comments) return;
    this.hospitalService.submitFeedback(this.feedback).subscribe(() => {
      this.submitted = true;
      this.feedback.comments = '';
    });
  }
}
