import { CampusPrograma } from "./campus-programa";

export class Campus {
    id?: number | null | undefined;
    nombre?: string | null | undefined;
    campusPrograma?: CampusPrograma;

    constructor(id?: number, nombre?: string){
        this.id = id;
        this.nombre = nombre;
    }
}

