import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-digital-prescription',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './digital-prescription.component.html',
  styleUrls: ['./digital-prescription.component.css']
})
export class DigitalPrescriptionComponent implements OnInit {
  patientName = 'Patient';

  prescriptions = [
    {
      id: 'RX-2026-881',
      date: '2026-11-28',
      doctorName: 'Dr. Rajesh Kulkarni (MD, DM Cardiology)',
      department: 'Cardiology & Heart Care',
      diagnosis: 'Mild Hypertension & Routine Cardiac Wellness',
      medicines: [
        { name: 'Tab. Telmisartan 40mg', dosage: '1-0-0 (Morning)', duration: '30 Days', instructions: 'After breakfast' },
        { name: 'Tab. Ecosprin 75mg', dosage: '0-1-0 (Afternoon)', duration: '30 Days', instructions: 'After lunch' },
        { name: 'Cap. Omega-3 Fatty Acids', dosage: '0-0-1 (Night)', duration: '15 Days', instructions: 'After dinner' }
      ],
      advice: 'Reduce salt intake, brisk walk 30 mins daily, follow-up after 1 month.'
    },
    {
      id: 'RX-2026-742',
      date: '2026-10-14',
      doctorName: 'Dr. Ananya Sharma (MD, DM Neurology)',
      department: 'Neurology & Brain Center',
      diagnosis: 'Episodic Tension Headache',
      medicines: [
        { name: 'Tab. Naproxen 500mg', dosage: '1-0-1 (SOS)', duration: '5 Days', instructions: 'Only during headache after food' },
        { name: 'Tab. Vitamin B12 + D3', dosage: '1-0-0 (Morning)', duration: '30 Days', instructions: 'With milk or water' }
      ],
      advice: 'Maintain 7-8 hours of sleep and stay hydrated.'
    }
  ];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    const user = this.hospitalService.getCurrentUser();
    if (user) this.patientName = user.name;
  }

  printRx() {
    window.print();
  }
}
