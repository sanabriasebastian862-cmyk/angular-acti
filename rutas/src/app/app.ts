
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Ruta {
  id: number;
  nombre: string;
  distancia: number;
  turno: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})

export class App {

  nombre: string = '';
  distancia: number | null = null;
  turno: string = '';

  mensaje: string = '';

  rutas: Ruta[] = [];

  turnos: string[] = [
    'Mañana',
    'Mediodía',
    'Tarde',
    'Noche'
  ];

  contador: number = 1;

  registrar() {

    if (
      this.nombre.trim() === '' ||
      this.distancia === null ||
      this.distancia <= 0 ||
      this.turno === ''
    ) {
      this.mensaje = 'Complete todos los campos correctamente';
      return;
    }

    let nuevaRuta: Ruta = {
      id: this.contador,
      nombre: this.nombre,
      distancia: this.distancia,
      turno: this.turno
    };

    this.rutas.push(nuevaRuta);

    this.contador++;

    this.nombre = '';
    this.distancia = null;
    this.turno = '';

    this.mensaje = '';

  }

  eliminar(id: number) {

    this.rutas = this.rutas.filter(
      ruta => ruta.id !== id
    );

  }

  get total() {
    return this.rutas.length;
  }

  get rutaLarga() {
    return this.rutas.filter(
      ruta => ruta.distancia >= 20
    ).length;
  }

  get rutaCorta() {
    return this.rutas.filter(
      ruta => ruta.distancia < 20
    ).length;
  }

}
