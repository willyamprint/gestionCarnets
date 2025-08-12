import { Rol } from "../model/rol";

export class RespuestaRol {

    token : string;
    rol : Rol;

    constructor(private value: string){
        this.token = value;

        this.rol = {'nombre':'admin'};
        this.rol = {'nombre':'soporte'};
        this.rol = {'nombre':'estudiante'};
    }
}
