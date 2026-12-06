import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medical-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './medical-reports.component.html',
  styleUrls: ['./medical-reports.component.css']
})
export class MedicalReportsComponent {
  reports = [
    {
      reportId: 'LAB-9041',
      testName: 'Complete Blood Count (CBC) & Lipid Profile',
      department: 'Pathology & Biochemistry',
      doctorName: 'Dr. Rajesh Kulkarni',
      date: '2026-11-27',
      status: 'Normal',
      summary: 'Hemoglobin: 14.2 g/dL | Total Cholesterol: 178 mg/dL (Within Optimal Range)'
    },
    {
      reportId: 'RAD-5512',
      testName: '2D Echocardiography & Digital ECG',
      department: 'Cardiology Diagnostics',
      doctorName: 'Dr. Rajesh Kulkarni',
      date: '2026-11-27',
      status: 'Normal',
      summary: 'LVEF 62%, Normal sinus rhythm, No regional wall motion abnormality.'
    },
    {
      reportId: 'LAB-8820',
      testName: 'HbA1c & Fasting Blood Glucose',
      department: 'Endocrinology Lab',
      doctorName: 'Dr. Meera Joshi',
      date: '2026-10-12',
      status: 'Borderline',
      summary: 'HbA1c: 5.8% | Fasting Glucose: 104 mg/dL (Dietary control advised)'
    }
  ];

  downloadReport(rep: any) {
    alert(`Downloading Official PDF Report: ${rep.reportId} - ${rep.testName}`);
  }
}
