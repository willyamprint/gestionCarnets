import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubirfotoService {

  url = 'http://127.0.0.1:8000/api/subir-foto'

  constructor(private http:HttpClient) { }

  // getHeader(token:any) { //creamos un encabezado el cual va a recibir un token //
  //   const headers = new HttpHeaders({ //definimos una constante de encabezado la cual la vamos a generar por httpheaders, que antes importamos //
  //     'Content-Type' : 'application/json', //especifica el tipo de medio o MIME del recurso que se está enviando. En este caso, application/json indica que el contenido es un objeto JSON, lo que permite al servidor o al cliente interpretar correctamente los datos//
  //     'Authorization' : 'Bearer ' + token // definimos la autorizacion //  
  //   }); 
  //   return {'headers': headers}; // retornamos el objeto del encabezado //
  // }

  subirFoto(id: string, formData: FormData): Observable<any> {
    return this.http.post(`http://127.0.0.1:8000/api/subir-foto/${id}`, formData);  
  }
}
