import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.css']
})
export class BookAppointmentComponent implements OnInit {
  departments: any[] = [];
  availableDoctors: any[] = [];
  bookingSuccess = false;

  form = {
    patientName: '',
    patientEmail: '',
    phone: '',
    department: '',
    doctorName: '',
    date: '',
    timeSlot: '10:30 AM',
    symptoms: ''
  };

  timeSlots = ['09:30 AM', '10:30 AM', '11:30 AM', '02:00 PM', '04:30 PM', '06:30 PM'];

  constructor(private hospitalService: HospitalService, private router: Router) {}

  ngOnInit() {
    const user = this.hospitalService.getCurrentUser();
    if (user) {
      this.form.patientName = user.name;
      this.form.patientEmail = user.email;
    }

    this.hospitalService.getDepartments().subscribe(depts => {
      this.departments = depts;
      if (depts.length) {
        this.form.department = depts[0].name;
        this.onDepartmentChange();
      }
    });
  }

  onDepartmentChange() {
    const selected = this.departments.find(d => d.name === this.form.department);
    this.availableDoctors = selected ? selected.doctors : [];
    this.form.doctorName = this.availableDoctors.length ? this.availableDoctors[0].name : '';
  }

  submitBooking() {
    if (!this.form.patientName || !this.form.date) return;
    this.hospitalService.bookAppointment(this.form).subscribe(() => {
      this.bookingSuccess = true;
      setTimeout(() => {
        this.router.navigate(['/user/my-appointment']);
      }, 1500);
    });
  }
}
