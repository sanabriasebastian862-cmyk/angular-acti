import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Taller {
  id: number;
  nombre: string;
  cupos: number;
  categoria: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly categorias: string[] = ['Música', 'Danza', 'Teatro', 'Pintura'];
  readonly umbralCapacidadAlta = 25;

  nombre = '';
  cupos: number | null = null;
  categoria = '';

  mensajeError = '';
  talleres: Taller[] = [];
  private siguienteId = 1;

  get totalTalleres(): number {
    return this.talleres.length;
  }

  get totalCapacidadAlta(): number {
    return this.talleres.filter((taller) => taller.cupos >= this.umbralCapacidadAlta).length;
  }

  get totalCapacidadReducida(): number {
    return this.talleres.filter((taller) => taller.cupos < this.umbralCapacidadAlta).length;
  }

  registrarTaller(): void {
    const nombreLimpio = this.nombre.trim();
    const cuposTexto = this.cupos === null || this.cupos === undefined ? '' : String(this.cupos).trim();
    const cuposNumero = Number(cuposTexto);
    const esCuposValido =
      cuposTexto !== '' && Number.isInteger(cuposNumero) && cuposNumero > 0;

    if (!nombreLimpio) {
      this.mensajeError = 'El nombre del taller es obligatorio.';
      return;
    }

    if (!esCuposValido) {
      this.mensajeError = 'El número de cupos debe ser un entero mayor que 0.';
      return;
    }

    if (!this.categoria) {
      this.mensajeError = 'Debe seleccionar una categoría.';
      return;
    }

    this.talleres.push({
      id: this.siguienteId++,
      nombre: nombreLimpio,
      cupos: cuposNumero,
      categoria: this.categoria,
    });

    this.limpiarFormulario();
  }

  eliminarTaller(id: number): void {
    this.talleres = this.talleres.filter((taller) => taller.id !== id);
  }

  private limpiarFormulario(): void {
    this.nombre = '';
    this.cupos = null;
    this.categoria = '';
    this.mensajeError = '';
  }
}
