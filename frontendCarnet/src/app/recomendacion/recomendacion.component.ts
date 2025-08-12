import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recomendacion',
  imports: [CommonModule],
  templateUrl: './recomendacion.component.html',
  styleUrl: './recomendacion.component.css',
  standalone: true
})
export class RecomendacionComponent {

  modalAbierto: boolean = false;

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }
}
