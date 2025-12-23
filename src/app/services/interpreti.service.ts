import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Interprete } from '../component/interprete/interprete.component';

@Injectable({
  providedIn: 'root'
})
export class InterpretiService {
  [x: string]: any;

  private interpretiUrl = 'http://localhost:8080/api/interpreti';

  constructor(private http: HttpClient) { }

  public findAll(): Observable<Interprete[]> {
    return this.http.get<Interprete[]>(`${this.interpretiUrl}/listaInterpreti`);
  }

  public findNome(id: string): Observable<Interprete[]> {
    return this.http.get<Interprete[]>(`${this.interpretiUrl}/interprete/nomeOrCognome?nomeOrCognome=${id}`);
  }

 createInterprete(nome: string, cognome: string) {
  const params = new URLSearchParams();
  params.set('nome', nome);
  params.set('cognome', cognome);

  return this.http.post(
    `${this.interpretiUrl}/new?${params.toString()}`,
    null,
    { responseType: 'text' }
  );
}
}
