import { Component, OnInit } from '@angular/core';
import { AuthorizationServiceService } from '../../services/authorization-service.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent implements OnInit {

  constructor(private BasicAuth: AuthorizationServiceService){}

  ngOnInit(): void {
    this.BasicAuth.clearUser();
  }



}
