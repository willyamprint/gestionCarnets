export class Rol {
    id?: number | null | undefined;
    nombre: string;

    constructor(id?: number, nombre: string = ''){
        this.id = id;
        this.nombre = nombre;
    }
}
