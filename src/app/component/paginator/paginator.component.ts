import { Component } from '@angular/core';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.css'
})
export class PaginatorComponent {
  p: number = 1;
  //Esempio di collezione generica
  collection: any[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14,
  15, 16, 17, 22, 2, 3, 23, 23, 43, 54, 5466, 231];
 }
