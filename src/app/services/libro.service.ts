import { Injectable } from '@angular/core';

export interface Libro {
  titulo: string;
  autor: string;
  sinopsis: string;
  paginas: number;
  genero: string;
  disponible: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  
  // Data quemada (Hardcoded) optimizada con 3 ejemplos para la simulación
  private librosData: Libro[] = [
    {
      titulo: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      autor: 'Robert C. Martin',
      sinopsis: 'Un libro fundamental para aprender a escribir código limpio, legible y altamente optimizado, promoviendo excelentes prácticas de desarrollo.',
      paginas: 464,
      genero: 'Tecnología / Ingeniería de Software',
      disponible: true
    },
    {
      titulo: 'The Pragmatic Programmer: Your Journey to Mastery',
      autor: 'Andrew Hunt & David Thomas',
      sinopsis: 'Una guía maestra llena de analogías y consejos prácticos que van desde la responsabilidad personal y el desarrollo profesional hasta la arquitectura de software.',
      paginas: 352,
      genero: 'Tecnología / Desarrollo Profesional',
      disponible: false
    },
    {
      titulo: 'Refactoring: Improving the Design of Existing Code',
      autor: 'Martin Fowler',
      sinopsis: 'Explica a fondo los principios de la refactorización y cómo mejorar el diseño del código existente sin alterar su comportamiento externo, optimizando el rendimiento y la mantenibilidad.',
      paginas: 448,
      genero: 'Tecnología / Arquitectura de Software',
      disponible: true
    }
  ];

  constructor() { }

  // Retorna el arreglo completo con los 3 libros
  obtenerLibros(): Libro[] {
    return this.librosData;
  }
}