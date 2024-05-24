import { Component, OnInit } from '@angular/core';
import { InterpretiService } from '../../services/interpreti.service';
import { Interprete } from '../interprete/interprete.component';



@Component({
  selector: 'app-new-interprete',
  templateUrl: './new-interprete.component.html',
  styleUrl: './new-interprete.component.css'
})
export class NewInterpreteComponent implements OnInit {
  Nome: string = '';
  Congome: string= '' ;
  interpreti?: Interprete[];

  constructor(private InterpreteService: InterpretiService){}

  ngOnInit(): void {

  }
  nuovo() {

   this.InterpreteService.NewI(this.Nome, this.Congome).subscribe({
    next: (data) => {
      this.interpreti = data;
      console.log(data);
    },
    error: (e) => {
      console.error('Errore durante la ricerca per nome:', e.message);
    }

   });

}

}
