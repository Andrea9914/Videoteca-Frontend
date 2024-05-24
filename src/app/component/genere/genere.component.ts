import { Component, OnInit } from '@angular/core';
import { GeneriService } from '../../services/generi.service';

export class Genere {
  descrizione?: string;
  id?: string;
  imagine?:string;
}

@Component({
  selector: 'app-genere',
  templateUrl: './genere.component.html',
  styleUrl: './genere.component.css',
})
export class GenereComponent implements OnInit {

  generi?: Genere[];
  id: string = '';

  constructor(private generiService: GeneriService) {}

  ngOnInit() {
    this.loadGeneri();
  }

  loadGeneri() {
    if (this.id) {
      this.generiService.findByDescrizione(this.id).subscribe({
        next: (data) => {
          this.generi = data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante la ricerca per descrizione:', e.message);
        },
      });
    } else {
      this.generiService.findAll().subscribe({
        next: (data) => {
          this.generi = data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante il recupero di tutti i generi:', e.message);
        },
      });
    }
  }
}
