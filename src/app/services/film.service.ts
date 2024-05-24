import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { Film } from '../component/film/film.component';

@Injectable({
  providedIn: 'root',
})
export class FilmService {

  private filmUrl = `http://localhost:8080/api/film`;


  constructor(private http: HttpClient) {
  }
  public findAll(): Observable<Film[]> {

    return this.http.get<Film[]>(`${this.filmUrl}/filmAll`);
  }

  // public findId(id: string): Observable<Film> {

  //   return this.http.get<Film>(`${this.filmu}/fil/${id}`) ;
  // }
  public findId(id: string): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.filmUrl}/fil/${id}`);
  }
  public findTitle(titolo: string): Observable<Film[]>{
    return this.http.get<Film[]>(`${this.filmUrl}/Titolo?Titolo=${titolo}`);
  }
  public findByGenere(titolo: string): Observable<Film[]>{
    return this.http.get<Film[]>(`${this.filmUrl}/TitoloByGenere?genere=${titolo}`);
  }
  public find(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.filmUrl}/all`);
  }
  public addIn(interprete: Number, film: number): Observable<any>{
    return this.http.get<Film[]>(`${this.filmUrl}/aggiungi?idFilm=${film}&idInterprete=${interprete}`);
  }
  salvafilm(filmDTO: any): Observable<any> {
    return this.http.post<any>(`${this.filmUrl}/due`, filmDTO);
  }
  public delete(film: number): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.filmUrl}/eliminaFilm?id=${film}`);
  }
}
