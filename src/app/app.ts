import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,  // mark this as standalone
  imports: [HttpClientModule, RouterOutlet, LoginComponent, SignupComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  // fix typo here
})
export class App {
  protected title = 'PFEAZIZ';
}
