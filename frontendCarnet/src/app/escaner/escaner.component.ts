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
  procesando: boolean = false; 

  constructor(private carnetService: CarnetService, private router: Router) {}

  buscarTitular() {
    if (!this.documento || this.procesando) return;

    this.procesando = true; 

    this.carnetService.buscarPorDocumento(this.documento, this.token).subscribe({
      next: (res) => {
        this.titular = res.titular;
        this.marcarImpreso();
      },
      error: (err) => {
        this.titular = null;
        this.mensaje = err.error.message || 'Error buscando el titular';
        this.resetFlujo();
      }
    });
  }

  marcarImpreso() {
    this.carnetService.marcarImpreso(this.documento, this.token).subscribe({
      next: (res) => {
        this.mensaje = res.message;
        if (this.titular) {
          this.titular.estado_carnet = 'Impreso';
        }
        this.resetFlujo();
      },
      error: (err) => {
        this.mensaje = err.error.message || 'Error actualizando el carnet';
        this.resetFlujo();
      }
    });
  }

  private resetFlujo() {
    setTimeout(() => {
      this.documento = '';     
      this.titular = null;  
      this.procesando = false; 
    }, 16); 
  }
}

