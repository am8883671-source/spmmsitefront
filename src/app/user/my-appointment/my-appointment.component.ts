import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-my-appointment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-appointment.component.html',
  styleUrls: ['./my-appointment.component.css']
})
export class MyAppointmentComponent implements OnInit {
  appointments: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    const user = this.hospitalService.getCurrentUser();
    this.hospitalService.getAppointments(user?.email).subscribe(data => {
      this.appointments = data;
    });
  }

  cancelAppointment(id: string) {
    this.hospitalService.updateAppointmentStatus(id, 'Cancelled').subscribe(() => {
      const apt = this.appointments.find(a => a._id === id);
      if (apt) apt.status = 'Cancelled';
    });
  }
}
