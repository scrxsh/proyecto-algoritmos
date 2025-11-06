import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../services/api';



interface Cedula {
  cedula: string;
  [key: string]: any; // otros campos dinámicos
}


@Component({
  selector: 'app-hola',
  imports: [CommonModule],
  templateUrl: './hola.html',
  styleUrl: './hola.css',
})

export class Hola {
  cedula = signal('');
  resultado = signal<Cedula | null>(null);
  error = signal('');
  cargando = signal(false);

  constructor(private api: Api) {}

  buscar() {
    this.error.set('');
    this.resultado.set(null);
    this.cargando.set(true);

    this.api.buscarCedula(this.cedula()).subscribe({
      next: (res: Cedula) => {
        this.cargando.set(false);
        if (res) {
          this.resultado.set(res);
        } else {
          this.error.set('No se encontró la cédula.');
        }
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Error al conectar con el servidor.');
      },
    });
  }

  onCedulaInput(value: string) {
  // Mantener solo dígitos
  const numeros = value.replace(/\D/g, '');
  this.cedula.set(numeros);
}
}
