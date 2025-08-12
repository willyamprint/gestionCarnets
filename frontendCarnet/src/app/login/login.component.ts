import { Component, inject } from '@angular/core';
import { LoginService } from '../services/login.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { RespuestaRol  } from '../model/respuesta-rol';
import { noop } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  providers: [LoginService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm : FormGroup;
  consultaForm : FormGroup;

  respuestaRol : RespuestaRol | null = null;
  token : string | null = null;
  rol : string | null = null;
  id!: number;
  selectedOption = ''; 

  constructor(private router: Router, private loginService : LoginService, private fb: FormBuilder){
    this.loginForm = this.fb.group({
      name: '',
      password: '',  
    });

    this.consultaForm = this.fb.group({
      nombre: '',      
      documento: ''  
    });
  }

  ngOnInit():void {                             
    this.token = localStorage.getItem('token');
    
  }

  login():void{
    this.loginService.login(this.loginForm.get('name')?.value,
    this.loginForm.get('password')?.value).subscribe(
    data => {
      this.respuestaRol = data;
      if(this.respuestaRol != null){
        localStorage.setItem('token', this.respuestaRol.token);

        console.log('respuesta completa del backend:', this.respuestaRol);

        localStorage.setItem('rol', this.respuestaRol.rol.nombre);
        this.rol = this.respuestaRol.rol.nombre;
      }

      if(this.rol == 'admin' || this.rol == 'soporte'){
        this.router.navigate(['/carnet']);
      }

    }, 
      err => {console.log(err)
        alert("credenciales incorrectas");
      }
    )
  };

  consultarTitular(): void {
    const nombre = this.consultaForm.get('nombre')?.value;
    const documento = this.consultaForm.get('documento')?.value;
    this.loginService.verificarDocumento(nombre, documento).subscribe(
      (data: any) => {
        if (data && data.titular && data.titular.id) {
          localStorage.setItem('nombre', nombre);
          localStorage.setItem('documento', documento);
          localStorage.setItem('idTitular', data.titular.id.toString());

          const tipo = this.selectedOption;

          console.log(data.titular.id); 
          console.log(nombre); 
          console.log(documento); 
          this.router.navigate(['/carnetitular', data.titular.id],{
            state: {nombre: data.titular.nombre, documento: data.titular.documento, tipo: this.selectedOption}
          });
        } else {
        alert('Titular del carnet no encontrado, por favor verifique sus datos');
      }
      },
      err => {
        alert('Titular del carnet no encontrado, por favor verifique sus datos');
      }
    );
  }
}
