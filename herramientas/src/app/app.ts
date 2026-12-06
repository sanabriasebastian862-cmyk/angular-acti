
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Herramienta {
  id: number;
  nombre: string;
  horas: number;
  area: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})

export class App {

  nombre: string = '';
  horas: number | null = null;
  area: string = '';

  mensaje: string = '';

  herramientas: Herramienta[] = [];

  areas: string[] = [
    'Carpintería',
    'Electricidad',
    'Mecánica',
    'Jardinería'
  ];

  contador: number = 1;

  registrar() {

    if (
      this.nombre.trim() === '' ||
      this.horas === null ||
      !Number.isInteger(this.horas) ||
      this.horas < 0 ||
      this.area === ''
    ) {
      this.mensaje = 'Complete todos los campos correctamente';
      return;
    }

    let nuevaHerramienta: Herramienta = {
      id: this.contador,
      nombre: this.nombre,
      horas: this.horas,
      area: this.area
    };

    this.herramientas.push(nuevaHerramienta);

    this.contador++;

    this.nombre = '';
    this.horas = null;
    this.area = '';

    this.mensaje = '';
  }

  eliminar(id: number) {

    this.herramientas = this.herramientas.filter(
      herramienta => herramienta.id !== id
    );

  }

  get total() {
    return this.herramientas.length;
  }

  get requierenRevision() {
    return this.herramientas.filter(
      herramienta => herramienta.horas >= 50
    ).length;
  }

  get usoNormal() {
    return this.herramientas.filter(
      herramienta => herramienta.horas < 50
    ).length;
  }

}
