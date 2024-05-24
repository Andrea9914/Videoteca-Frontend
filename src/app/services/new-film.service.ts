import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Film } from '../component/film/film.component';

@Injectable({
  providedIn: 'root'
})
export class NewFilmService {

  private filmUrl = `http://localhost:8080/api/film`;


  constructor(private http: HttpClient) {
  }


  public creaFilm( titolo: string, anno: string, gene: string, attore : string): Observable<Film>{
  return this.http.get<Film>(`${this.filmUrl}/creaFilm?titolo=${titolo}&anno=${anno}&genere=${gene}&nome=${attore}`);
  }

  // public listaFilm(): Observable<Film[]> {
  //   return this.http.get<Film[]>(`${this.filmUrl}/filmAll`)
  // }
  // public findAll(): Observable<Interprete[]>{
  // return this.http.get<Interprete[]>(`http://localhost:8080/api/interpreti/listaInterpreti`);
  // }
  // public findAllG(): Observable<Genere[]> {
  // return this.http.get<Genere[]>(`http://localhost:8080/api/generi/listaGeneri`);
  // }



}
