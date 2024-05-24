import { Component,  OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';


export class Film {
  public id?: number;
  public titolo?: string;
  public anno?: string;
  public genereDescrizione?: string;
}

@Component({
  selector: 'app-film',
  templateUrl: './film.component.html',
  styleUrls: ['./film.component.css'],
})
export class FilmComponent implements OnInit {
  films?: Film[];
  id: string = '';

  constructor(private filmService: FilmService) {}

  ngOnInit() {
    this.loadFilms();
  }

  // Metodo per caricare tutti i film o per eseguire la ricerca
  loadFilms() {
    if (this.id) {
      // Se c'è un valore nella variabile 'id', esegui la ricerca
      this.filmService.findTitle(this.id).subscribe({
        next: (data) => {
          this.films = data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante la ricerca per titolo:', e.message);
        },
      });

      // Esegui la ricerca per genere
      this.filmService.findByGenere(this.id).subscribe({
        next: (data) => {
          // Unisci i risultati alla lista dei film
          this.films = this.films ? [...this.films, ...data] : data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante la ricerca per genere:', e.message);
        },
      });
    } else {
      // Se 'id' è vuoto, carica tutti i film
      this.filmService.findAll().subscribe({
        next: (data) => {
          this.films = data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante il recupero di tutti i film:', e.message);
        },
      });
    }
  }
}

  // naviga() {
  //   this.route.navigate(['film-single'], {queryParams: {
  //     id: JSON.stringify(this.id)
  //   }})

  // }

  // search() {
  //   this.filmService.findTitle(this.id).subscribe({
  //     next: (data) => {
  //       if (data) {
  //         this.films = data; // Metti il singolo film all'interno di un array
  //         console.log(data);
  //         console.log(this.film)
  //         this.show = true;
  //       } else {
  //         console.error("Nessun film trovato per l'ID:", this.id);
  //       }
  //     },
  //     error: (e) => {
  //       console.error('Errore durante la ricerca del film:', e.message);
  //     },
  //   });
  // }

  //   this.filmService.findId(this.id).subscribe({
  //     next: (data) => {
  //       if (data) {
  //         this.films = [data]; // Metti il singolo film all'interno di un array
  //         console.log(data);
  //       } else {
  //         console.error('Nessun film trovato per l\'ID:', this.id);
  //       }
  //     },
  //     error: (e) => {
  //       console.error('Errore durante la ricerca del film:', e.message);
  //     },
  //   });

  // }

