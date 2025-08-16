import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filtro',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './filtro.component.html',
  styleUrl: './filtro.component.css'
})
export class FiltroComponent {
  @Input() campusList: any[] = [];
  @Input() programaList: any[] = [];

  filtros = {
    campus_id: null as number | null,
    programa_id: null as number | null,
    cargo: '' as string,
    estado_foto: '' as string,
  };

  @Output() filtrosCambiados = new EventEmitter<any>();

  aplicar() {
    this.filtrosCambiados.emit(this.filtros);
  }

  limpiar() {
    this.filtros = { campus_id: null, programa_id: null, cargo: '', estado_foto:''};
    this.filtrosCambiados.emit(this.filtros);
  }
}
