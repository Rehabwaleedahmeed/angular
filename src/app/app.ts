import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Students } from './componnts/student/student';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Students],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab1');
}
