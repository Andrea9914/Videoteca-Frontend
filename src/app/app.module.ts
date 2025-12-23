import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './component/welcome/welcome.component';
import { ErrorComponent } from './component/error/error.component';
import { FilmComponent } from './component/film/film.component';
import { NavigationComponent } from './component/navigation/navigation.component';
import { FooterComponent } from './component/footer/footer.component';
import { JumbotronComponent } from './component/jumbotron/jumbotron.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './component/home/home.component';
import { GenereComponent } from './component/genere/genere.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { InterpreteComponent } from './component/interprete/interprete.component';
import { NewFilmComponent } from './component/new-film/new-film.component';
import { NewInterpreteComponent } from './component/new-interprete/new-interprete.component';
import { NewGenereComponent } from './component/new-genere/new-genere.component';
import { AddInterpreteComponent } from './component/add-interprete/add-interprete.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DeleteFilmComponent } from './component/delete-film/delete-film.component';
import { LogoutComponent } from './component/logout/logout.component';
import { LoginComponent } from './component/login/login.component';
import { AuthInterceptor } from './services/Auth.Interceptor';
import { RegisterComponent } from './register/register.component';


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
    InterpreteComponent,
    NewFilmComponent,
    NewInterpreteComponent,
    NewGenereComponent,
    AddInterpreteComponent,
    DeleteFilmComponent,
    RegisterComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    NgxPaginationModule,
    ReactiveFormsModule, 

  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
