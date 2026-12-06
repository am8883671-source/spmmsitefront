import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HospitalService } from '../../services/hospital.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent implements OnInit {
  departments: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.hospitalService.getDepartments().subscribe(data => {
      this.departments = data;
    });
  }
}

interface Doctor {
  name: string;
  qualification: string;
  experience: string;
  timing: string;
}

interface Department {
  id: number;
  name: string;
  icon: string;
  description: string;
  doctors: Doctor[];
}

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class Departmentcomponent {
  departments: Department[] = [
    {
      id: 1,
      name: 'Cardiology',
      icon: '❤️',
      description: 'Comprehensive heart care, ECG, 2D Echo, and advanced cardiac treatments.',
      doctors: [
        { name: 'Dr. Rajesh Deshmukh', qualification: 'MD, DM (Cardiology)', experience: '15+ Years', timing: '10:00 AM - 2:00 PM' },
        { name: 'Dr. Sneha Kulkarni', qualification: 'MBBS, DNB (Cardiology)', experience: '10+ Years', timing: '4:00 PM - 8:00 PM' }
      ]
    },
    {
      id: 2,
      name: 'Neurology',
      icon: '🧠',
      description: 'Diagnosis and treatment for brain, spinal cord, and nervous system disorders.',
      doctors: [
        { name: 'Dr. Amitabh Joshi', qualification: 'MD, DM (Neurology)', experience: '18+ Years', timing: '11:00 AM - 3:00 PM' },
        { name: 'Dr. Priya Patil', qualification: 'MBBS, MD (Neuro)', experience: '9+ Years', timing: '5:00 PM - 8:30 PM' }
      ]
    },
    {
      id: 3,
      name: 'Orthopedics',
      icon: '🦴',
      description: 'Bone, joint replacement, fracture care, and sports injury treatments.',
      doctors: [
        { name: 'Dr. Vikram Jadhav', qualification: 'MS (Orthopedics)', experience: '14+ Years', timing: '10:30 AM - 2:30 PM' },
        { name: 'Dr. Rohan Chavan', qualification: 'MBBS, D.Ortho', experience: '8+ Years', timing: '4:30 PM - 8:00 PM' }
      ]
    },
    {
      id: 4,
      name: 'Pediatrics',
      icon: '👶',
      description: 'Complete healthcare, vaccination, and nutrition care for infants and children.',
      doctors: [
        { name: 'Dr. Anjali Gokhale', qualification: 'MD (Pediatrics)', experience: '12+ Years', timing: '10:00 AM - 1:30 PM' },
        { name: 'Dr. Sameer Shinde', qualification: 'MBBS, DCH', experience: '7+ Years', timing: '5:00 PM - 9:00 PM' }
      ]
    },
    {
      id: 5,
      name: 'Gynecology & Obstetrics ',
      icon: '🩺',
      description: 'Maternity care, women’s wellness, and laparoscopic gynecological surgeries.',
      doctors: [
        { name: 'Dr. Kavita Pawar', qualification: 'MD, DGO', experience: '16+ Years', timing: '11:00 AM - 3:00 PM' },
        { name: 'Dr. Meera Sawant', qualification: 'MS (OBGY)', experience: '11+ Years', timing: '5:30 PM - 8:30 PM' }
      ]
    },
    {
      id: 6,
      name: 'General Medicine ',
      icon: '🏥',
      description: 'Primary healthcare, diabetes, blood pressure, and seasonal illness management.',
      doctors: [
        { name: 'Dr. Suresh Bhosale', qualification: 'MD (Internal Medicine)', experience: '20+ Years', timing: '9:30 AM - 1:30 PM' },
        { name: 'Dr. Neha Mahajan', qualification: 'MBBS, MD', experience: '6+ Years', timing: '4:00 PM - 8:00 PM' }
      ]
    }
  ];
}