import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';
import { Film } from '../film/film.component';


@Component({
  selector: 'app-delete-film',
  templateUrl: './delete-film.component.html',
  styleUrl: './delete-film.component.css'
})




export class DeleteFilmComponent implements OnInit {
  films?: Film[] ;
  titolo!: " ";
  messaggio: string | undefined;
  selectedFilm: number | null = null;


  constructor(private filmService: FilmService) {}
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


  }
    passaSelezioni(): void {
      if (this.selectedFilm) {
        console.log('Film selezionato:', this.selectedFilm);
        this.gestisciSelezioni(this.selectedFilm);
      } else {
        alert('Seleziona sia un film che un interprete prima di procedere.');
      }
    }

    gestisciSelezioni(film: number): void {

      this.filmService.delete(film)
      this.messaggio=  "interprete Aggiunto" ;

      };




}

   // this.filmService.delete(this.titolo).subscribe({
    //   next: (data) => {
    //     this.films = data;
    //     console.log(data);
    //     this.messaggio = "FILM ELIMINATO";
    //   },
    //   error: (e) => {
    //     console.error('Errore durante il recupero di tutti i film:', e.message);
    //   },
    // });


