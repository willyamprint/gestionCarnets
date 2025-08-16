import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarnetService } from '../services/carnet.service';
import { Carnet } from '../model/carnet';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-validarfoto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './validarfoto.component.html',
  styleUrl: './validarfoto.component.css',
  providers: [CarnetService]
})
export class ValidarfotoComponent implements OnInit {


  Carnets: Carnet[] = [];
  token: string | null  = null;

  fotografia : string | ArrayBuffer | null = null;
  foto_url : string | null = null;

  constructor(
    private carnetService: CarnetService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
  this.token = localStorage.getItem('token');

  const idParam = this.route.snapshot.paramMap.get('id');
  const id = idParam ? Number(idParam) : null;

  if (id) {
    this.cargarCarnetUnico(id);
  } else {
    this.cargarCarnets();
  }
}

  cargarCarnets() {
  this.carnetService.getCarnets(this.token).subscribe({
    next: (res: any) => {
      this.Carnets = res.carnets
        .filter((c: Carnet) => c.titular?.estado_foto === 'pendiente')
        .map((c: Carnet) => ({
          ...c,
          foto_url: c.titular?.foto ? `http://localhost:8000/storage/${c.titular.foto}` : null
        }));
    },
    error: (err) => {
      console.error(err);
      alert('Error al cargar carnets');
    }
  });
}

cargarCarnetUnico(id: number) {
  if (!this.token) {
    alert('No se encontró el token de autenticación');
    return;
  }
  
  this.carnetService.getFotoById(id, this.token).subscribe({
    next: (res: any) => {
      this.Carnets = [{
        ...res.carnet,
        foto_url: res.carnet.titular?.foto ? `http://localhost:8000/storage/${res.carnet.titular.foto}` : null
      }];
      console.log('Foto URL:', this.Carnets[0].foto_url);
    },
    error: (err) => {
      console.error(err);
      alert('Error al cargar carnet');
    }
  });
}
  validarFoto(id: number | null | undefined, estado: string) {
  if (!id) {
    alert('No se encontró el ID del titular');
    return;
  }

  if (!this.token) {
    alert('No se encontró el token de autenticación');
    return;
  }

  this.carnetService.validarFoto(id, estado, this.token).subscribe({
    next: () => {
      alert('Estado actualizado: ' + estado);
      // this.cargarCarnets();
      this.router.navigate(['/carnet']);
    },
    error: (err) => {
      console.error(err);
      alert('Error al actualizar la foto');
    }
  });
}

}
