import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibroService, Libro } from '../../services/libro.service';

@Component({
  selector: 'app-tarjeta-libro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta-libro.component.html',
  styleUrl: './tarjeta-libro.component.css'
})
export class TarjetaLibroComponent implements OnInit {
  public listaLibros: Libro[] = [];

  // Inyección del servicio de datos
  constructor(private libroService: LibroService) {}

  ngOnInit(): void {
    this.listaLibros = this.libroService.obtenerLibros();
  }
}