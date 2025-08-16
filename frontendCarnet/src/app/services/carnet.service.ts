import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carnet } from '../model/carnet';
import { User } from '../model/user';
import { Titular } from '../model/titular';

@Injectable({
  providedIn: 'root'
})
export class CarnetService {

  url = 'http://127.0.0.1:8000/api/carnet';
  url1 = 'http://127.0.0.1:8000/api';
  

  constructor(private http: HttpClient) { }

  getHeader(token:any) { //creamos un encabezado el cual va a recibir un token //
    const headers = new HttpHeaders({ //definimos una constante de encabezado la cual la vamos a generar por httpheaders, que antes importamos //
      'Content-Type' : 'application/json', //especifica el tipo de medio o MIME del recurso que se está enviando. En este caso, application/json indica que el contenido es un objeto JSON, lo que permite al servidor o al cliente interpretar correctamente los datos//
      'Authorization' : 'Bearer ' + token // definimos la autorizacion //  
    }); 
    return {'headers': headers}; // retornamos el objeto del encabezado //
  }


  getCarnets(token:any):Observable<any>{
    let options = this.getHeader(token); // creamos una variable opciones que la va a procesar el header y le enviamos el token como argumento //
    return this.http.get(this.url, options)
  }

  storeCarnet(token:any, data: any):Observable<any>{
    let options = this.getHeader(token);
    return this.http.post(this.url, data, options);
  }

  getCampusProgramas(token: string): Observable<any> {
    let headers = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    return this.http.get('http://127.0.0.1:8000/api/campusPrograma', headers);
  }

  updateCarnet(token:any, id: string, dato: any):Observable<any>{
    let options = this.getHeader(token);
    return this.http.patch(this.url+"/"+id, dato, options);
  }

  getCarnetById(token: any, id: string): Observable<any> {
  let options = this.getHeader(token);
  return this.http.get(this.url + "/" + id, options);
  }

  getCarnetByTitular(id:string, nombre:string, documento:string): Observable<any> {
    return this.http.get(`http://127.0.0.1:8000/api/carnetTitular/${id}`,
      { params: { nombre, documento } }
    );
  }

  getDuplicadoByTitular(id: string, nombre: string, documento: string) {
  return this.http.post<any>(`/api/carnetduplicado/${id}`, { nombre, documento });
}

  buscarPorDocumento(documento: string, token:string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.get(`${this.url1}/carnets/buscar/${documento}`, options);
  }

  marcarImpreso(documento: string, token:string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.put(`${this.url1}/carnets/marcarimpreso/${documento}`, {}, options);
  }

  getCarnetsFiltrados(token: string, filtros: any): Observable<any> {
    let options = this.getHeader(token);
    let params: any = {};
    if (filtros.campus_id) params.campus_id = filtros.campus_id;
    if (filtros.programa_id) params.programa_id = filtros.programa_id;
    if (filtros.cargo) params.cargo = filtros.cargo;
    return this.http.get(`${this.url}`, { ...options, params });
  }

  validarFoto(id: number, estado: string, token: string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.put(`http://127.0.0.1:8000/api/validarfoto/${id}`, { estado_foto: estado }, options);
  }

  getFotoById(id: number, token: string | null) {
      let options = this.getHeader(token);
      return this.http.get(`http://127.0.0.1:8000/api/carnet/${id}`, options);
  }
}
