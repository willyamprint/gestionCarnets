import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-buscador',
  imports: [FormsModule],
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css'
})
export class BuscadorComponent {
  texto : string = ''; 

  @Output() buscar = new EventEmitter<string>();

  emitirBusqueda() {
    this.buscar.emit(this.texto);
  }
}
  