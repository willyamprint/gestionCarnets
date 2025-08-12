import { Component } from '@angular/core';
import { CarnetService } from '../services/carnet.service';
import { Carnet } from '../model/carnet';
import { Titular } from '../model/titular';
import { Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BuscadorComponent } from '../buscador/buscador.component';
import { FiltroComponent } from '../filtro/filtro.component';
import { FormsModule } from '@angular/forms';
import { ExcelComponent} from '../excel/excel.component'

@Component({
  selector: 'app-carnet',
  standalone: true,
  imports: [CommonModule, RouterModule, BuscadorComponent, FormsModule, FiltroComponent, ExcelComponent],
  providers:[CarnetService],
  templateUrl: './carnet.component.html',
  styleUrl: './carnet.component.css'
})
export class CarnetComponent {

  listaFiltrada: Carnet[] = [];

  filtros = {
    campus_id: null,
    programa_id: null
};

  campusList: any[] = [];
  programaList: any[] = [];

  listaCarnets : Carnet[] = [];
  listaCarnetsOriginal: Carnet[] = [];  


  token: string | null = null;
  rol: string | null = null;

  id: any | null = null;
  nombre: string | null = null;

  constructor(private carnetService: CarnetService, private router : Router){ }

  ngOnInit(): void {
    this.token = localStorage.getItem('token');
    this.rol = localStorage.getItem('rol');
    
    if(this.token){
      this.mostrarCarnets();
    }else{
      window.location.reload();
    }
  }


  mostrarCarnets(): void {
    this.carnetService.getCarnets(this.token).subscribe(data => {
    if (Array.isArray(data.carnets)) {
      this.listaCarnets = data.carnets;
      this.listaCarnetsOriginal = [...data.carnets]; // guardamos copia
      this.listaFiltrada = [...this.listaCarnets];
      this.extraerListas(); // ahora se ejecuta con la lista completa
    } else if (data.carnet) {
      this.listaCarnets = [data.carnet];
      this.listaCarnetsOriginal = [data.carnet];
      this.listaFiltrada = [data.carnet];
      this.extraerListas();
    } else {
      this.listaCarnets = [];
      this.listaCarnetsOriginal = [];
      this.listaFiltrada = [];
      console.warn("No se recibieron carnets");
    }
  }, err => {
    console.error(err);
  });
  }

  filtrarCarnets(termino: string): void {
    const terminoNormalizado = termino.trim().toLowerCase();

    if (!terminoNormalizado) {
      this.listaFiltrada = [...this.listaCarnets];
      return;
    }

    this.listaFiltrada = this.listaCarnets.filter(c =>
      c.titular?.nombre?.toLowerCase().includes(terminoNormalizado) ||
      c.titular?.documento?.toString().includes(terminoNormalizado) ||
      c.titular?.apellido?.toLowerCase().includes(terminoNormalizado) ||
      c.titular?.cargo?.toLowerCase().includes(terminoNormalizado) ||
      c.titular?.campus_programa?.programa?.nombre?.toLowerCase().includes(terminoNormalizado) ||
      c.titular?.campus_programa?.campus?.nombre?.toLowerCase().includes(terminoNormalizado) ||
      c.titular?.campus?.nombre?.toLowerCase().includes(terminoNormalizado) ||
      c.semestre?.toString().includes(terminoNormalizado) ||
      c.nImpreso?.toString().includes(terminoNormalizado) ||
      c.razon?.toLowerCase().includes(terminoNormalizado) ||
      c.estado?.toLowerCase().includes(terminoNormalizado)
    );
  }

  aplicarFiltrosDesdeHijo(filtros: any) {
  this.listaFiltrada = this.listaCarnets.filter(c => {
    return (!filtros.campus_id || c.titular?.campus?.id === filtros.campus_id || c.titular?.campus_programa?.campus?.id === filtros.campus_id) &&
          (!filtros.programa_id || c.titular?.campus_programa?.programa?.id === filtros.programa_id) &&
          (!filtros.cargo || c.titular?.cargo?.toLowerCase() === filtros.cargo.toLowerCase());
  });
}
  extraerListas(): void {
  const campusIds = new Set<number>();
  const programaIds = new Set<number>();

  const campusListTemp: { id: number; nombre: string }[] = [];
  const programaListTemp: { id: number; nombre: string }[] = [];

  this.listaCarnetsOriginal.forEach(carnet => {
    const titular = carnet.titular;

    console.log('Carnet:', carnet);
    // console.log('Campus:', titular?.campus_programa?.campus);
    // console.log('Programa:', titular?.campus_programa?.programa);

    const campus = titular?.campus_programa?.campus;
    if (campus?.id && !campusIds.has(campus.id)) {
      campusIds.add(campus.id);
      campusListTemp.push({ id: campus.id, nombre: campus.nombre ?? '' });
    }

    const programa = titular?.campus_programa?.programa;
    if (programa?.id && !programaIds.has(programa.id)) {
      programaIds.add(programa.id);
      programaListTemp.push({ id: programa.id, nombre: programa.nombre ?? '' });
    }

    const campusDirecto = titular?.campus;
    if (campusDirecto?.id && !campusIds.has(campusDirecto.id)) {
      campusIds.add(campusDirecto.id);
      campusListTemp.push({ id: campusDirecto.id, nombre: campusDirecto.nombre ?? '' });
    }
  });

  this.campusList = campusListTemp;
  this.programaList = programaListTemp;
}
}
