import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  url = 'http://127.0.0.1:8000/api/auth/'

  url1 = 'http://127.0.0.1:8000/api/verificardocumento/';

  constructor(private http: HttpClient) { }

  login(name: any, password: any) : Observable<any>{
    return this.http.post(this.url+"login", {name, password});
  }

  registro(data:{name: string; password: string; rol_id: string}): Observable     <any>{
    return this.http.post(this.url+"registrar", data);
  } 
  
  verificarDocumento(nombre: string, documento: string) {
    return this.http.post(this.url1, { nombre, documento });
  }
}
