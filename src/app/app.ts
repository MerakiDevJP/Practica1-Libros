import { Component, signal } from '@angular/core';
import { TarjetaLibroComponent } from './components/tarjeta-libro/tarjeta-libro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarjetaLibroComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Libros');
}
