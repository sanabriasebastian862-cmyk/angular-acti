
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Material {
  id: number;
  nombre: string;
  peso: number;
  tipo: string;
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
  tipo: string = '';

  mensaje: string = '';

  materiales: Material[] = [];

  tipos: string[] = [
    'Papel',
    'Plástico',
    'Cartón',
    'Metal'
  ];

  contador: number = 1;

  registrar() {

    if (
      this.nombre.trim() === '' ||
      this.peso === null ||
      this.peso <= 0 ||
      this.tipo === ''
    ) {
      this.mensaje = 'Complete todos los campos correctamente';
      return;
    }

    let nuevoMaterial: Material = {
      id: this.contador,
      nombre: this.nombre,
      peso: this.peso,
      tipo: this.tipo
    };

    this.materiales.push(nuevoMaterial);

    this.contador++;

    this.nombre = '';
    this.peso = null;
    this.tipo = '';

    this.mensaje = '';

  }

  eliminar(id: number) {

    this.materiales = this.materiales.filter(
      material => material.id !== id
    );

  }

  get total() {
    return this.materiales.length;
  }

  get entregaGrande() {
    return this.materiales.filter(
      material => material.peso >= 5
    ).length;
  }

  get entregaPequena() {
    return this.materiales.filter(
      material => material.peso < 5
    ).length;
  }

}