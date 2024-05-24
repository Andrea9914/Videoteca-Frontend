import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthorizationServiceService } from '../../services/authorization-service.service';

@Component({
  selector: 'app-login',
  templateUrl:'./login.component.html',
  styleUrls:['./login.component.css']
})

export class LoginComponent implements OnInit {

  userId = "";
  password = "";
  autenticato = false;
  errorMsg = "Spiacente , la user o la password non sono corretti.";

  titolo: string = "Accesso & Autenticazione";
 sottotitolo: string = "Procedi inserendo la userid e la password";

  constructor(private route : Router, private BasicAuth: AuthorizationServiceService ) { }

  ngOnInit(): void {
  }
  gestAut() {

    console.log("UserID:", this.userId);


    if(this.BasicAuth.autentica(  this.userId,this.password) ){
      this.autenticato = true;
      this.route.navigate(["welcome", this.userId]);
    }else{
      this.autenticato= false;
    }

    }
 }
