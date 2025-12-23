import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements OnInit {

  messaggio = "Ciao sono il componente welcome";
  saluti: any;

  utente = "";

  titolo: string = "Benvenuti in Alpha Videoteca";
  sottotitolo: string = "Tantissimi film da vedere e scaricare";

  constructor(private route : ActivatedRoute){}

   ngOnInit(): void {
    this.utente = this.route.snapshot.params["userId"];
    console.log(this.messaggio);
   }

}
