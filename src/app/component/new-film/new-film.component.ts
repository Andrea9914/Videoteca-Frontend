import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';
import { GeneriService } from '../../services/generi.service';
import { InterpretiService } from '../../services/interpreti.service';
import { Film } from '../film/film.component';
import { Interprete } from '../interprete/interprete.component';
import { Genere } from '../genere/genere.component';


interface FilmDTO {
  titolo: string;
  anno: string;
  genereId: number;
  interpreti: number[];
}

@Component({
  selector: 'app-new-film',
  templateUrl: './new-film.component.html',
  styleUrl: './new-film.component.css'
})

export class NewFilmComponent implements OnInit {


  selectedGenere: number| null = null;
  selectedInterprete: number | null = null;


  messaggio: string = "";
  Titolo: string = "";
  Anno: string = "";
  films: Film[] = [];

  interpreti: Interprete[] = [];
  generi: Genere[] = [];

  constructor(private filmService: FilmService, private interpretiService: InterpretiService, private generiService: GeneriService) {}

  ngOnInit(): void {
    this.generiService.findAll().subscribe({
      next: (data) => {
        this.generi = data;
        console.log(data);
      },
      error: (e) => {
        console.error('Errore durante il recupero di tutti i generi:', e.message);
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
    if (this.selectedGenere && this.selectedInterprete && this.Titolo && this.Anno) {
      console.log('Genere selezionato:', this.selectedGenere);
      console.log('Interprete selezionato:', this.selectedInterprete);
      this.gestisciSelezioni(this.selectedGenere, this.selectedInterprete, this.Titolo, this.Anno);
    } else {
      alert('Seleziona sia un genere che un interprete e compila tutti i campi prima di procedere.');
    }
  }

  gestisciSelezioni(genereId: number, interpreteId: number, titolo: string, anno: string): void {
    const filmDTO: FilmDTO = {
      titolo: titolo,
      anno: anno,
      genereId: genereId,
      interpreti: [interpreteId] // Puoi aggiungere altri interpreti se necessario
    };

    this.filmService.salvafilm(filmDTO).subscribe({
      next: (response) => {
        console.log('Film creato con successo:', response);
        this.messaggio = 'Film creato con successo!';
      },
      error: (e) => {
        console.error('Errore durante la creazione del film:', e.message);
        this.messaggio = 'Errore durante la creazione del film.';
      }
    });
  }
}
