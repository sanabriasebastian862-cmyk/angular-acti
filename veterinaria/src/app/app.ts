
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Mascota {
  id: number;
  nombre: string;
  peso: number;
  especie: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})

export class App {

  nombre: string = '';
  peso: number | null = null;
  especie: string = '';

  mensaje: string = '';

  mascotas: Mascota[] = [];

  especies: string[] = [
    'Perro',
    'Gato',
    'Conejo',
    'Otro'
  ];

  contador: number = 1;

  registrar() {

    if (
      this.nombre.trim() === '' ||
      this.peso === null ||
      this.peso <= 0 ||
      this.especie === ''
    ) {
      this.mensaje = 'Complete todos los campos correctamente';
      return;
    }

    let nuevaMascota: Mascota = {
      id: this.contador,
      nombre: this.nombre,
      peso: this.peso,
      especie: this.especie
    };

    this.mascotas.push(nuevaMascota);

    this.contador++;

    this.nombre = '';
    this.peso = null;
    this.especie = '';

    this.mensaje = '';

  }

  eliminar(id: number) {

    this.mascotas = this.mascotas.filter(
      mascota => mascota.id !== id
    );

  }

  get total() {
    return this.mascotas.length;
  }

  get pesoAlto() {
    return this.mascotas.filter(
      mascota => mascota.peso >= 10
    ).length;
  }

  get pesoBajo() {
    return this.mascotas.filter(
      mascota => mascota.peso < 10
    ).length;
  }

}
