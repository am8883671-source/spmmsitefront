import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalPatients = 0;
  totalAppointments = 0;
  totalDepartments = 0;
  totalEnquiries = 0;
  recentAppointments: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.hospitalService.getPatients().subscribe(p => this.totalPatients = p.length);
    this.hospitalService.getDepartments().subscribe(d => this.totalDepartments = d.length);
    this.hospitalService.getEnquiries().subscribe(e => this.totalEnquiries = e.length);
    this.hospitalService.getAppointments().subscribe(a => {
      this.totalAppointments = a.length;
      this.recentAppointments = a.slice(0, 5);
    });
  }

  markCompleted(id: string) {
    this.hospitalService.updateAppointmentStatus(id, 'Completed').subscribe(() => {
      const item = this.recentAppointments.find(a => a._id === id);
      if (item) item.status = 'Completed';
    });
  }
}
