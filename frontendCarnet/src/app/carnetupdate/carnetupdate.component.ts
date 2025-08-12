import { Component } from '@angular/core';
import { CarnetService } from '../services/carnet.service';
import { Carnet } from '../model/carnet';
import { Titular } from '../model/titular';
import { Programa } from '../model/programa';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validator, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CarnetComponent } from '../carnet/carnet.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carnetupdate',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  providers: [CarnetService],
  templateUrl: './carnetupdate.component.html',
  styleUrl: './carnetupdate.component.css'
})
export class CarnetupdateComponent {

  token : string | null = null;
  rol : string | null = null;
  carnetActualizarForm : FormGroup;
  cargoEstudiante : boolean = false;

  id : any| null = null;

  constructor(private activatedRoute: ActivatedRoute, private carnetService: CarnetService,
   private router: Router, private fb: FormBuilder){

    this.carnetActualizarForm = this.fb.group({
      nombre:['', Validators.required],
      apellido:['', Validators.required],
      documento:['', Validators.required],
      cargo:['', Validators.required],
      celular:['', Validators.required],
      campus_programa_id:[''],
      programa_id:[''],
      campus_id:[''],
      semestre:['',Validators.required],
      razon:[''],
      ultimaFechaEntrega:['',Validators.required]
    });
  }

  ngOnInit(): void {
    this.token = localStorage.getItem('token');
    this.rol = localStorage.getItem('rol');
    this.id = this.activatedRoute.snapshot.paramMap.get('id'); 

    if (this.token && this.id) {
      this.getCarnetById(this.id); 
    }else {
      window.location.reload();
      this.router.navigate(['/carnet']);
    }
    

    this.carnetActualizarForm.get('cargo')?.valueChanges.subscribe(valor => {
      this.cargoEstudiante = valor === 'estudiante';

      if (this.cargoEstudiante) {
        this.carnetActualizarForm.get('programa_id')?.setValidators([Validators.required]);
        this.carnetActualizarForm.get('semestre')?.setValidators([Validators.required]);
      } else {
        this.carnetActualizarForm.get('programa_id')?.clearValidators();
        this.carnetActualizarForm.get('semestre')?.clearValidators();
      }
      this.carnetActualizarForm.get('programa_id')?.updateValueAndValidity();
      this.carnetActualizarForm.get('semestre')?.updateValueAndValidity();
  });
  }


  getCarnetById(id: string): void {
    this.carnetService.getCarnetById(this.token, id).subscribe(data => {
      console.log(data);

      const carnet = data.carnet;
      const titular = carnet.titular;

      if(!titular){
        console.error("no se recibio correctamente el titular");
        return; 
      }

      this.cargoEstudiante = titular.cargo === 'estudiante';
      
      const formData: any = {
        nombre: titular.nombre,
        apellido: titular.apellido,
        documento: titular.documento,
        cargo: titular.cargo,
        celular: titular.celular,
        campus_id: titular.campus_id || titular.campus_programa?.campus?.id || '',
        programa_id: titular.programa_id || titular.campus_programa?.programa?.id || '',
        semestre: carnet.semestre,
        razon: carnet.razon.trim(),
        ultimaFechaEntrega: carnet.ultimaFechaEntrega
      }
    this.carnetActualizarForm.patchValue(formData)

    });
  }

  actualizarCarnet(): void {
  if (this.carnetActualizarForm.invalid) {
    this.carnetActualizarForm.markAllAsTouched();
    return;
  }

  const formValues = this.carnetActualizarForm.value;

  const payload : any = {
    semestre: formValues.semestre,
    razon: formValues.razon,
    ultimaFechaEntrega: formValues.ultimaFechaEntrega,
    titular: {
      nombre: formValues.nombre,
      apellido: formValues.apellido,
      documento: formValues.documento,
      cargo: formValues.cargo,
      celular: formValues.celular,
      // campus_programa_id: formValues.campus_programa_id,
      // campus_id: formValues.campus_id,
      // programa_id: formValues.programa_id,
    }
  } ;

  // if (formValues.cargo !== 'estudiante') {
  //   delete payload.titular.programa_id;
  //   delete payload.semestre;
  // }

  if(formValues.cargo == 'estudiante'){
    payload.semestre = formValues.semestre;
    payload.titular.campus_id = formValues.campus_id; // obligatorio
    payload.titular.programa_id = formValues.programa_id; // obligatorio

  }else{
     payload.titular.campus_id = formValues.campus_id;
    delete payload.semestre; // no aplica
    delete payload.titular.programa_id;
  }

  this.carnetService.updateCarnet(this.token, this.id, payload).subscribe(
    data => {
      alert("Carnet actualizado correctamente");
      this.router.navigate(['/carnet']);
    },
    err => {
      console.error("Error al actualizar el carnet", err);
    }
  );
}
}
