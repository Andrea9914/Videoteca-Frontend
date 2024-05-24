import { Component } from '@angular/core';
import { FilmService } from '../../services/film.service';
import { Interprete } from '../interprete/interprete.component';
import { Film } from '../film/film.component';
import { InterpretiService } from '../../services/interpreti.service';

@Component({
  selector: 'app-add-interprete',
  templateUrl: './add-interprete.component.html',
  styleUrls: ['./add-interprete.component.css']
})
export class AddInterpreteComponent {

  films?:Film[];
  interpreti?:Interprete[];
  selectedFilm: number | null = null;
  selectedInterprete: number | null = null;
  messaggio: string=  "" ;

    constructor(private filmService: FilmService, private interpretiService: InterpretiService) {}

  ngOnInit(): void {

  this.filmService.find().subscribe({
    next: (data) => {
      this.films = data;
      console.log(data);
    },
    error: (e) => {
      console.error('Errore durante il recupero di tutti i film:', e.message);
    },
  });

  this.interpretiService.findAll().subscribe({
    next: (data) => {
      this.interpreti = data;
      console.log(data);
    },
    error: (e) => {
      console.error('Errore durante il recupero di tutti gli interpreti:', e.message);
    }
  });
}

  passaSelezioni(): void {
    if (this.selectedFilm && this.selectedInterprete) {
      console.log('Film selezionato:', this.selectedFilm);
      console.log('Interprete selezionato:', this.selectedInterprete);
      // Chiamare il metodo per gestire le selezioni
      this.gestisciSelezioni(this.selectedFilm, this.selectedInterprete);
    } else {
      alert('Seleziona sia un film che un interprete prima di procedere.');
    }
  }

  gestisciSelezioni(film: number, interprete: number): void {
    this.filmService.addIn(interprete, film)
    this.messaggio=  "interprete Aggiunto" ;

    };
}
