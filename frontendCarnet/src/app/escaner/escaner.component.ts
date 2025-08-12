import { Component } from '@angular/core';
import { CarnetService } from '../services/carnet.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Route } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-escaner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [CarnetService],
  templateUrl: './escaner.component.html',
  styleUrl: './escaner.component.css'
})
export class EscanerComponent {

  token: string = localStorage.getItem('token') || '';
  documento: string = '';
  titular: any = null;
  mensaje: string = '';

  constructor(private carnetService: CarnetService, private router : Router) {}

   buscarTitular() {
    if (!this.documento) return;

    this.carnetService.buscarPorDocumento(this.documento, this.token).subscribe({
      next: (res) => {
        this.titular = res.titular;
        this.mensaje = '';
      },
      error: (err) => {
        this.titular = null;
        this.mensaje = err.error.message || 'Error buscando el titular';
      }
    });
  }

  marcarImpreso() {
    if (!this.documento) return;

    this.carnetService.marcarImpreso(this.documento, this.token).subscribe({
      next: (res) => {
        this.mensaje = res.message;
        this.titular.estado_carnet = 'Impreso';
        this.router.navigate(['carnet']);
      },
      error: (err) => {
        this.mensaje = err.error.message || 'Error actualizando el carnet';
      }
    });
  }
}

