import { Component, OnInit } from '@angular/core';
import { InterpretiService } from '../../services/interpreti.service';

export class Interprete{
nome?:string;
cognome?:string;
id?:number;

}

@Component({
  selector: 'app-interprete',
  templateUrl: './interprete.component.html',
  styleUrl: './interprete.component.css'
})
export class InterpreteComponent implements OnInit {

  id: string = '';
  interpreti?: Interprete[];

  constructor(private interpretiService: InterpretiService) {}

  ngOnInit() {
    this.loadInterpreti();
  }

  loadInterpreti() {
    if (this.id) {
      this.interpretiService.findNome(this.id).subscribe({
        next: (data) => {
          this.interpreti = data;
          console.log(data);
        },
        error: (e) => {
          console.error('Errore durante la ricerca per nome:', e.message);
        }
      });
    } else {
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
  }
}
