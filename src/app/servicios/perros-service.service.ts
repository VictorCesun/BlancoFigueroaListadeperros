import { Injectable } from '@angular/core';
import { Perro } from '../interfaces/perro';

@Injectable({
  providedIn: 'root'
})
export class PerrosServiceService {
  getPerro() {
    throw new Error('Method not implemented.');
  }
    perros: Perro[] =[
    {
      imagen: 'assets/white-poodle-playing-in-the-yard--182178740-59af2b3fc4124400107c9da3.jpg',
      nombre: 'Firulais',
      edad: '4 años',
      raza: 'Pudel',
      descripcion: ['Juguetón', 'Leal', 'Come croquetas']
    },
    {
      imagen: 'assets/R.jpg',
      nombre: 'Gato',
      edad: '3 años',
      raza: 'Chihuahua',
      descripcion: ['Es un perro', 'Leal', 'Come croquetas']
    },
    {
      imagen: 'assets/RRR.jpg',
      nombre: 'Paloma',
      edad: '2 años',
      raza: 'Labrador',
      descripcion: ['Prieto', 'Leal', 'Come croquetas']
    },
    {
      imagen: 'assets/RRRR.jpg',
      nombre: 'Chocolate',
      edad: '5 años',
      raza: 'Golden Retriever',
      descripcion: ['Alocado', 'Leal', 'Come croquetas']
    },
  ];
  constructor() { }

getPerros(): Perro[] {
  return this.perros;
}
}
