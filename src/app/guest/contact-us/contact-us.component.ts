import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  enquiry = { name: '', email: '', phone: '', subject: '', message: '' };
  submitted = false;

  constructor(private hospitalService: HospitalService) {}

  sendEnquiry() {
    if (!this.enquiry.name || !this.enquiry.email || !this.enquiry.message) return;
    this.hospitalService.submitEnquiry(this.enquiry).subscribe(() => {
      this.submitted = true;
      this.enquiry = { name: '', email: '', phone: '', subject: '', message: '' };
    });
  }
}
