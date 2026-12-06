import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-manage-enquiries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-enquiries.component.html',
  styleUrls: ['./manage-enquiries.component.css']
})
export class ManageEnquiriesComponent implements OnInit {
  enquiries: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.hospitalService.getEnquiries().subscribe(data => this.enquiries = data);
  }

  markResolved(id: string) {
    this.hospitalService.resolveEnquiry(id).subscribe(() => {
      const item = this.enquiries.find(e => e._id === id);
      if (item) item.status = 'Resolved';
    });
  }
}
