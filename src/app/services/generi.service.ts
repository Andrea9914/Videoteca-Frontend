import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Genere } from '../component/genere/genere.component';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class GeneriService {
  private generiUrl = `http://localhost:8080/api/generi`;


  constructor(private http: HttpClient) {
  }

  public findAll(): Observable<Genere[]> {

   return this.http.get<Genere[]>(`${this.generiUrl}/listaGeneri`);
  }

  public findByDescrizione(id: string): Observable<Genere[]>{

    return this.http.get<Genere[]>(`${this.generiUrl}/descrizione?descrizione=${id}`)
  }
  //public newGenere(descrizione: string): Observable<Genere[]>{
    //const headers = new HttpHeaders().set('Content-Type', 'application/json');
    //return this.http.post<Genere[]>(`${this.generiUrl}/nuovo?Nome=${descrizione}`, { headers })
  //}
  public newGenere(descrizione: string) {
  return this.http.post(
    `${this.generiUrl}/nuovo`,
    { descrizione },
    { responseType: 'text' as 'json' }
  );
}
}
