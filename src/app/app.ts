import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { Navbar } from './layout/navbar/navbar';
import { Main } from './layout/main/main';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    ButtonModule,
    Navbar,
    Main,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio-Urless-frontend');
}
