import { Component } from '@angular/core';
import { GeneriService } from '../../services/generi.service';
import { Genere } from '../genere/genere.component';

@Component({
  selector: 'app-new-genere',
  templateUrl: './new-genere.component.html',
  styleUrl: './new-genere.component.css'
})
export class NewGenereComponent {


  generi?: Genere[];
  descrizione: string = '';
  messaggio: string = "";


  constructor(private generiService: GeneriService) {}

  ngOnInit() {
    this.generiService.newGenere(this.descrizione)
    this.messaggio = "Genere Aggiunto";

  };

}
