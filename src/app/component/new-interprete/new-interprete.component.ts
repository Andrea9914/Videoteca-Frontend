import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InterpretiService } from '../../services/interpreti.service';
import { Interprete } from '../interprete/interprete.component';

@Component({
  selector: 'app-new-interprete',
  templateUrl: './new-interprete.component.html',
  styleUrls: ['./new-interprete.component.css']
})
export class NewInterpreteComponent {

  interpreteForm: FormGroup;
  messaggio: string="";

  constructor(
    private fb: FormBuilder,
    private interpreteService: InterpretiService,
    private router: Router
  ) {
    this.interpreteForm = this.fb.group({
      nome: ['', Validators.required],
      cognome: ['', Validators.required]
    });
  }

onSubmit() {
  if (this.interpreteForm.valid) {
    const { nome, cognome } = this.interpreteForm.value;

    this.interpreteService.createInterprete(nome, cognome)
      .subscribe({
        next: (res: any) => {
          this.messaggio = res; // "Interprete creato"
          this.interpreteForm.reset();
        },
        error: (err) => {
          if (err.status === 400) {
            this.messaggio = err.error;
          } else {
            this.messaggio = "Errore di comunicazione";
          }
        }
      });
  }
}
}
