import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hola } from './hola/hola';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hola],
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {
  protected readonly title = signal('frontend');
}
