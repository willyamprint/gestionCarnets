import { Component } from '@angular/core';
import { Carnet } from '../model/carnet';
import { CarnetService } from '../services/carnet.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SubirfotoComponent } from '../subirfoto/subirfoto.component';
import { RecomendacionComponent } from '../recomendacion/recomendacion.component';

@Component({
  selector: 'app-carnetitular',
  imports: [CommonModule, RouterModule, RecomendacionComponent, SubirfotoComponent],
  providers:[CarnetService],
  templateUrl: './carnetitular.component.html',
  styleUrl: './carnetitular.component.css'
})
export class CarnetitularComponent {

  carnetitular: Carnet[] = [];
  fotografia : string | ArrayBuffer | null = null;


  id: any | null = null;
  nombre: string | null = null;
  documento: string | null = null;
  tipo: string | null = null;

  constructor(private carnetService: CarnetService, private router: Router, private route: ActivatedRoute) { 

  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    const nav = this.router.getCurrentNavigation();
    if (nav?.extras.state) {
      this.nombre = nav.extras.state['nombre'];
      this.documento = nav.extras.state['documento'];
      localStorage.setItem('nombre', this.nombre ?? '');
      localStorage.setItem('documento', this.documento ?? '');
      this.tipo = nav.extras.state['tipo']; 

    if (this.id && this.nombre && this.documento) {
      if (this.tipo === 'duplicado') {
        this.mostrarCarnetDuplicado();
      }else {
        this.mostrarCarnetTitular();
      }
    }
    else {
        alert('No se recibió el documento del titular.');
        this.router.navigate(['/login']);
      }
    

    }else {
      this.nombre = localStorage.getItem('nombre');
      this.documento = localStorage.getItem('documento');
    }

    if (this.id && this.nombre && this.documento) {
      this.mostrarCarnetTitular();
    } else {
      alert('No se recibió el documento del titular. Acceso solo desde el login.');
      this.router.navigate(['/login']);
    }
  }

  mostrarCarnetTitular(): void {
    this.carnetService.getCarnetByTitular(this.id??'', this.nombre??'', this.documento??'').subscribe(data => {
      if (data && data.carnet) {
        this.carnetitular = [data.carnet];
        console.log('Nombre recibido:', this.nombre);
        console.log('Documento recibido:', this.documento);
        console.log(data.carnet);
        localStorage.setItem('nombre', this.nombre ?? '');
        localStorage.setItem('documento', this.documento ?? '');
        localStorage.setItem('id', this.id?? '');
        this.fotografia = data.foto_url;
        console.log('URL de la foto:', this.fotografia);

      } else {
        this.carnetitular = [];
        alert('No se encontró el carnet del titular.');
        this.router.navigate(['/login']);
      }
    });
  }


  mostrarCarnetDuplicado(): void {
  this.carnetService.getDuplicadoByTitular(this.id!, this.nombre!, this.documento!)
    .subscribe(data => {
      this.carnetitular = [data.carnet];
      this.fotografia = data.foto_url;
    });
}

  logout():void{

    localStorage.clear();
    this.router.navigate(['/login']).then(()=>{
      window.location.reload();
    });
  }

}