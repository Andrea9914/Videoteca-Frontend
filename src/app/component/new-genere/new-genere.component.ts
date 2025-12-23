import { Component } from '@angular/core';
import { GeneriService } from '../../services/generi.service';
import { Genere } from '../genere/genere.component';

@Component({
  selector: 'app-new-genere',
  templateUrl: './new-genere.component.html',
  styleUrls: ['./new-genere.component.css']
})
export class NewGenereComponent {

  descrizione: string = '';
  messaggio: string = '';

  constructor(private generiService: GeneriService) {}

  ngOnInit() {}

 aggiungiGenere() {
  this.generiService.newGenere(this.descrizione).subscribe({
    next: (res: any) => {
      this.messaggio = res; // "Genere creato"
    },
    error: (err) => {
      if (err.status === 400) {
        this.messaggio = err.error; // messaggio dal backend
      } else {
        this.messaggio = "Errore di comunicazione";
      }
    }
  });
}
}