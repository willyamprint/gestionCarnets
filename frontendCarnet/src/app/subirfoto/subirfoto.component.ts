  import { Component, OnInit } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { SubirfotoService } from '../services/subirfoto.service';
  import { Carnet } from '../model/carnet';
  import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
  import { Router } from '@angular/router';


  @Component({
    selector: 'app-subirfoto',
    imports: [CommonModule, ReactiveFormsModule],
    providers: [SubirfotoService],
    templateUrl: './subirfoto.component.html',
    styleUrl: './subirfoto.component.css'
  })
  export class SubirfotoComponent implements OnInit {
    subirFotoForm: FormGroup;
    selectedFile: File | null = null;
    fotografia : string | ArrayBuffer | null = null;

    readonly defaultImg = 'assets/img/default.jpg';
    imagenURL: string = this.defaultImg;

    idTitular: any | null = null;

    constructor(
      private fb: FormBuilder, private subirfotoService: SubirfotoService, private router: Router){
      this.subirFotoForm = this.fb.group({
        foto: [null]
      });
    }

    ngOnInit(): void {
      const idTitular = localStorage.getItem('idTitular');
      if (idTitular) {
        this.idTitular = +idTitular;
      } 
    }

    onFileSelected(event: any): void {
      const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
        this.selectedFile = input.files[0];

        const reader = new FileReader();
        reader.onload = () => {
          this.fotografia = reader.result;
        };
        reader.readAsDataURL(this.selectedFile);
      }
    }

    onSubmit(): void {
      if (!this.selectedFile) {
        alert('Por favor selecciona una foto.');
        return;
      }

      const formData = new FormData();
      formData.append('foto', this.selectedFile);

      if (!this.idTitular) {
        console.error('ID del titular no encontrado.');
        alert('ID del titular no encontrado.');
        return;
      }

      this.subirfotoService.subirFoto(this.idTitular.toString(), formData).subscribe({
        next: (res) => {
          alert('Foto subida correctamente');
          window.location.reload();

          
        },
        error: (err) => {
          console.error('Error al subir la foto:', err);
          alert('Error al subir la foto');
        }
      });
    }

}

