import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./component/header/header";

@Component({
  selector: 'app-root',
  standalone : true , 
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header]
})
export class App {
  protected readonly title = signal('AngularEkart');
}
