import { Component } from '@angular/core';
import { CarnetService } from '../services/carnet.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carnet-store',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  providers: [CarnetService],
  templateUrl: './carnet-store.component.html',
  styleUrl: './carnet-store.component.css'
})
export class CarnetStoreComponent {

  token: string | null = null;
  rol: string | null = null;
  carnetForm: FormGroup;

  cargoEstudiante: boolean = false;

  campusProgramas: any[] = [];
  campus: any[] = [];
  programasFiltrados: any[] = [];

  campusSeleccionado: number = 0;
  programaSeleccionado: number = 0;

  constructor(
    private router: Router,
    private carnetService: CarnetService,
    private fb: FormBuilder
  ) {
    this.carnetForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      documento: ['', Validators.required],
      cargo: ['', Validators.required],
      celular: ['', Validators.required],
      foto: [''],

      campus_id: [''],
      campus_programa_id: [''],

      semestre: [''],
      nImpreso: [''],
      razon: ['', Validators.required],
      ultimaFechaEntrega: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.token = localStorage.getItem('token');
    this.rol = localStorage.getItem('rol');

    if (!this.token) {
      window.location.reload();
      return;
    }

    if (this.rol !== 'admin') {
      alert("Acceso denegado");
      this.router.navigate(['/carnet']);
      return;
    }

    this.obtenerCampusProgramas();

    this.carnetForm.get('cargo')?.valueChanges.subscribe((valor: string) => {
      this.cargoEstudiante = valor === 'estudiante';

      if (this.cargoEstudiante) {
        // estudiante -> necesita campus y programa
        this.carnetForm.get('campus_id')?.setValidators([Validators.required]);
        this.carnetForm.get('campus_programa_id')?.setValidators([Validators.required]);
        this.carnetForm.get('semestre')?.setValidators([Validators.required, Validators.min(1)]);

      } else {
        // docente/administrativo -> necesita campus, pero no programa
        this.carnetForm.get('campus_id')?.setValidators([Validators.required]);
        this.carnetForm.get('campus_programa_id')?.clearValidators();
        this.carnetForm.get('semestre')?.clearValidators();
        this.carnetForm.patchValue({
        campus_programa_id: null,
        semestre: null
      });
    }
    this.carnetForm.get('campus_id')?.updateValueAndValidity();
    this.carnetForm.get('campus_programa_id')?.updateValueAndValidity();
    this.carnetForm.get('semestre')?.updateValueAndValidity();
    });
  }

  obtenerCampusProgramas(): void {
    this.carnetService.getCampusProgramas(this.token!).subscribe(data => {
      this.campusProgramas = data;

      this.campus = Array.from(
        new Map(data.map((cp: any) => [cp.campus.id, cp.campus])).values()
      );
    }, error => {
      console.error("Error al obtener campus-programas", error);
    });
  }

  onCampusChange(event: Event) {
    const campusId = +(event.target as HTMLSelectElement).value;
    this.campusSeleccionado = campusId;

    this.carnetForm.patchValue({ campus_id: campusId, campus_programa_id: null });
    
    this.programasFiltrados = this.campusProgramas
      .filter(cp => cp.campus.id === this.campusSeleccionado)
      .map(cp => cp.programa);
    this.carnetForm.patchValue({ campus_programa_id: null });
  }

  onProgramaChange(event: Event): void {
    const programaId = +(event.target as HTMLSelectElement).value;
    this.programaSeleccionado = programaId;

    const relacion = this.campusProgramas.find(cp =>
      cp.campus.id === this.campusSeleccionado &&
      cp.programa.id === this.programaSeleccionado
    );

    if (relacion) {
      this.carnetForm.patchValue({ campus_programa_id: relacion.id });
    } else {
      this.carnetForm.patchValue({ campus_programa_id: null });
    }
  }

  agregarCarnet(): void {
    if (this.carnetForm.invalid) {
      this.carnetForm.markAllAsTouched();
      return;
    }

    const payload = { ...this.carnetForm.value };

    if (payload.cargo === 'estudiante') {
      delete payload.campus_id;
    if (!payload.campus_programa_id) {
      alert("Debes seleccionar un programa");
      return;
    }
    if (!payload.semestre) {
      alert("Debes ingresar el semestre");
      return;
    }
    } else {
      delete payload.campus_programa_id;
      delete payload.semestre;
    if (!payload.campus_id) {
      alert("Debes seleccionar un campus");
      return;
    }
  }

  console.log("Datos que se envían al backend:", payload);

    this.carnetService.storeCarnet(this.token, payload).subscribe(data => {
      alert("Carnet agregado correctamente");
      this.router.navigate(['/carnet']);
    }, err => {
      console.error("Error al crear el carnet", err);
    });
  }
}

