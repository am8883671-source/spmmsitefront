import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-manage-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-feedback.component.html',
  styleUrls: ['./manage-feedback.component.css']
})
export class ManageFeedbackComponent implements OnInit {
  feedbacks: any[] = [];

  constructor(private hospitalService: HospitalService) {}

  ngOnInit() {
    this.hospitalService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }

  deleteFeedback(id: string) {
    this.hospitalService.deleteFeedback(id).subscribe(() => {
      this.feedbacks = this.feedbacks.filter(f => f._id !== id);
    });
  }
}
