
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  nombre: string = '';
  altura: number | null = null;
  tipo: string = '';

  error: string = '';

  plantas: any[] = [];

  opciones: string[] = [
    'Ornamental',
    'Medicinal',
    'Frutal',
    'Aromática'
  ];

  registrar() {

    if (this.nombre.trim() === '') {
      this.error = 'El nombre de la planta es obligatorio';
      return;
    }

    if (
      this.altura === null ||
      !Number.isInteger(Number(this.altura)) ||
      Number(this.altura) <= 0
    ) {
      this.error = 'La altura debe ser un entero mayor que cero';
      return;
    }

    if (this.tipo === '') {
      this.error = 'Seleccione un tipo de planta';
      return;
    }

    const nuevaPlanta = {
      id: Date.now() + Math.random(),
      nombre: this.nombre,
      altura: Number(this.altura),
      tipo: this.tipo
    };

    this.plantas.push(nuevaPlanta);

    this.nombre = '';
    this.altura = null;
    this.tipo = '';

    this.error = '';
  }

  eliminar(id: number) {
    this.plantas = this.plantas.filter(
      planta => planta.id !== id
    );
  }

  get total() {
    return this.plantas.length;
  }

  get altas() {
    return this.plantas.filter(
      planta => planta.altura >= 30
    ).length;
  }

  get bajas() {
    return this.plantas.filter(
      planta => planta.altura < 30
    ).length;
  }

}
