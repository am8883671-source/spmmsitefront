import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-manage-department',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-department.component.html',
  styleUrls: ['./manage-department.component.css']
})
export class ManageDepartmentComponent implements OnInit {
  departments: any[] = [];
  newDept = { name: '', headDoctor: '', description: '', icon: '🏥' };

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.hospitalService.getDepartments().subscribe(data => this.departments = data);
  }

  createDepartment() {
    if (!this.newDept.name || !this.newDept.headDoctor) return;
    this.hospitalService.addDepartment(this.newDept).subscribe(() => {
      this.loadDepartments();
      this.newDept = { name: '', headDoctor: '', description: '', icon: '🏥' };
    });
  }

  removeDepartment(id: string) {
    this.hospitalService.deleteDepartment(id).subscribe(() => {
      this.departments = this.departments.filter(d => d._id !== id);
    });
  }
}
