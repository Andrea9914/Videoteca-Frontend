import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  titolo: string = "Accesso & Autenticazione";
  sottotitolo: string = "Procedi inserendo la userid e la password";


  ngOnInit(): void {

  }

}
