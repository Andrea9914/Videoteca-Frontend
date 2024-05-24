import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { LoginComponent } from './component/login/login.component';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './component/welcome/welcome.component';
import { ErrorComponent } from './component/error/error.component';
import { FilmComponent } from './component/film/film.component';
import { NavigationComponent } from './component/navigation/navigation.component';
import { FooterComponent } from './component/footer/footer.component';
import { JumbotronComponent } from './component/jumbotron/jumbotron.component';
import { LogoutComponent } from './component/logout/logout.component';
import { HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './component/home/home.component';
import { GenereComponent } from './component/genere/genere.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { PaginatorComponent } from './component/paginator/paginator.component';
import { InterpreteComponent } from './component/interprete/interprete.component';
import { NewFilmComponent } from './component/new-film/new-film.component';
import { NewInterpreteComponent } from './component/new-interprete/new-interprete.component';

import { NewGenereComponent } from './component/new-genere/new-genere.component';
import { AddInterpreteComponent } from './component/add-interprete/add-interprete.component';
import { FormsModule } from '@angular/forms';
import { DeleteFilmComponent } from './component/delete-film/delete-film.component';


@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    LoginComponent,
    ErrorComponent,
    FilmComponent,
    NavigationComponent,
    FooterComponent,
    JumbotronComponent,
    LogoutComponent,
    HomeComponent,
    GenereComponent,
    PaginatorComponent,
    InterpreteComponent,
    NewFilmComponent,
    NewInterpreteComponent,
    NewGenereComponent,
    AddInterpreteComponent,
    DeleteFilmComponent,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    NgxPaginationModule,

  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
