import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/authorization-service.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent implements OnInit {

  constructor(private Auth: AuthService){}

  ngOnInit(): void {
    this.Auth.logout;
  }



}
