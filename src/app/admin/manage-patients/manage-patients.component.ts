import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-manage-patients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-patients.component.html',
  styleUrls: ['./manage-patients.component.css']
})
export class ManagePatientsComponent implements OnInit {
  patients: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.hospitalService.getPatients().subscribe(data => this.patients = data);
  }

  removePatient(id: string) {
    this.hospitalService.deletePatient(id).subscribe(() => {
      this.patients = this.patients.filter(p => p._id !== id);
    });
  }
}
