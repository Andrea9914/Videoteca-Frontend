import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from'@angular/router';


import { Injectable } from '@angular/core';
import { AuthService } from './authorization-service.service';


@Injectable({
 providedIn: 'root'
})

export class RouteGuardService implements CanActivate{

  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (!this.auth.isLogged()) {
      this.router.navigate(['login']);
      return false;
    }
    return true;
  }
}
