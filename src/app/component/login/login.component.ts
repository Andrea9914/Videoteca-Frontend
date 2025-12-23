import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authorization-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  userId = '';
  password = '';
  autenticato = true;
  errorMsg = '';
  titolo = 'Accesso & Registrazione';
  sottotitolo = 'Procedi inserendo nome e password';

  constructor(private auth: AuthService, private router: Router) {}

  gestAut() {
    this.errorMsg = '';
    this.autenticato = true;

    this.auth.autentica(this.userId, this.password).subscribe({
      next: (response: any) => {
        console.log('Login riuscito', response);
        this.auth.salvaToken(response.token);
        this.router.navigate(['welcome', this.userId]);
      },
      error: (err) => {
        console.error('Login fallito', err);
        this.autenticato = false;

        if (err.status === 401) {
          this.errorMsg = 'Username o password non validi';
        } else if (err.status === 404) {
          this.errorMsg = 'Utente non trovato';
        } else {
          this.errorMsg = 'Errore interno, riprova più tardi';
        }
      }
    });
  }
}
