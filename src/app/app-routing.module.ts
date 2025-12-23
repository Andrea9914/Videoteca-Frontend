import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { WelcomeComponent } from './component/welcome/welcome.component';
import { ErrorComponent } from './component/error/error.component';
import { FilmComponent } from './component/film/film.component';
import { LogoutComponent } from './component/logout/logout.component';
import { HomeComponent } from './component/home/home.component';
import { RouteGuardService } from './services/route-guard-service.service';
import { GenereComponent } from './component/genere/genere.component';
import { InterpreteComponent } from './component/interprete/interprete.component';
import { NewFilmComponent } from './component/new-film/new-film.component';
import { NewInterpreteComponent } from './component/new-interprete/new-interprete.component';
import { NewGenereComponent } from './component/new-genere/new-genere.component';
import { AddInterpreteComponent } from './component/add-interprete/add-interprete.component';
import { DeleteFilmComponent } from './component/delete-film/delete-film.component';
import { RegisterComponent } from './register/register.component';

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "login", component: LoginComponent },
  { path: "welcome/:userId", component: WelcomeComponent, canActivate:[RouteGuardService] },
  { path: "film", component: FilmComponent, canActivate:[RouteGuardService] },
  { path: "logout", component: LogoutComponent },
  { path: "genere", component: GenereComponent, canActivate:[RouteGuardService] },
  { path: "interprete", component: InterpreteComponent, canActivate:[RouteGuardService] },
  { path: "newFilm", component: NewFilmComponent, canActivate:[RouteGuardService] },
  { path: "newInterprete", component: NewInterpreteComponent, canActivate:[RouteGuardService] },
  { path: "newGenere", component: NewGenereComponent, canActivate:[RouteGuardService] },
  { path: "addI", component: AddInterpreteComponent, canActivate:[RouteGuardService] },
  { path: "delete", component: DeleteFilmComponent, canActivate:[RouteGuardService] },
  { path: "register", component: RegisterComponent },
  { path: "**", component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],   // ✅ FormsModule rimosso
  exports: [RouterModule]
})
export class AppRoutingModule { }
