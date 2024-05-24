import { Injectable } from "@angular/core";


@Injectable({
  providedIn: 'root'
})
export class AuthorizationServiceService {

  constructor() { }

  autentica (userid: string, password: string): boolean  {
    var retVal = (userid === 'pippo' && password === '1234') ? true : false;

    if (retVal){
      sessionStorage.setItem('Utente', userid);
    }
      return retVal;
    }

    loggedUser = () : string | null => (sessionStorage.getItem("Utente")) ?
    sessionStorage.getItem("Utente") : "";

    // isLogged = (): boolean => (sessionStorage.getItem("Utente")) ? true : false;

    isLogged(): boolean {
      if (typeof sessionStorage !== 'undefined') {
        // Controlla se l'utente è memorizzato in sessionStorage
        return sessionStorage.getItem("Utente") !== null;
      } else {
        // Se sessionStorage non è definito, restituisci false
        return false;
      }}

    clearUser = (): void => sessionStorage.removeItem("Utente");

    clearAll = (): void => sessionStorage.clear();

  }
