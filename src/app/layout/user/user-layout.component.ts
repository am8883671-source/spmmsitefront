import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { HospitalService } from '../../services/hospital.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {
  userName = 'Patient';
  userEmail = '';

  constructor(private router: Router, private hospitalService: HospitalService) {}

  ngOnInit() {
    const user = this.hospitalService.getCurrentUser();
    if (user) {
      this.userName = user.name || user.email.split('@')[0];
      this.userEmail = user.email;
    }
  }

  logout() {
    this.hospitalService.logout();
    this.router.navigate(['/guest/home']);
  }
}
