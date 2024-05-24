import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Interprete } from '../component/interprete/interprete.component';

@Injectable({
  providedIn: 'root'
})
export class InterpretiService {

  private interpretiUrl = `http://localhost:8080/api/interpreti`;

  constructor(private http: HttpClient) {
   }
   public findAll(): Observable<Interprete[]>{
    return this.http.get<Interprete[]>(`${this.interpretiUrl}/listaInterpreti`);
   }

   public findNome(id: string): Observable<Interprete[]>{
    return this.http.get<Interprete[]>(`${this.interpretiUrl}/interprete/nomeOrCognome?nomeOrCognome=${id}`)
   }

   public NewI(nome: string, cognome:string): Observable<Interprete[]>{
    return this.http.get<Interprete[]>(`${this.interpretiUrl}/nuovo?nome=${nome}&cognome=${cognome}`)
   }



}
