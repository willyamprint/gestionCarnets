import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RespuestaRol } from '../model/respuesta-rol';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-registrar',
  imports: [ReactiveFormsModule, CommonModule],
  providers:[LoginService],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.css'
})
export class RegistrarComponent {

  registroForm : FormGroup // declaramos la variable registroForm con el tipo adeacuado para realizar registro que vendria siendo formGroup // 

  respuestaRol : RespuestaRol | null = null; // definimos la respuesta, el toquen y el rol//
  token : string | null = null; 
  rol : string | null = null;

  constructor(private router: Router, private loginService: LoginService, private fb: FormBuilder){
    this.registroForm = this.fb.group({
      name:['', [Validators.required]],
      password:['', [Validators.required]],
      rol_id:['', [Validators.required]],
    });
  }

  

  registro():void{
    if (this.registroForm.invalid) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    const FormData = this.registroForm.value;

    this.loginService.registro(FormData).subscribe({
      next: (response:any) => {
        this.token = response.token;
        this.rol = FormData.rol_id
        this.respuestaRol = response.respuestaRol
        alert("usuario creado correctamente");
      },
      error: (error) => {
        alert("error en el registro del usuario:" + error.error.Error);
      },
    });
  }

}
