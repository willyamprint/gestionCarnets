import { Titular } from "./titular";

export class Carnet {
    id?: number | null | undefined;
    titular_id?: number | null | undefined;
    titular?: Titular;
    semestre?: string | null | undefined;
    nImpreso?: string | null | undefined;
    razon?: string | null | undefined;
    ultimaFechaEntrega?: Date | null | undefined;
    estado?: string | null | undefined;

    foto_url?: string | null | undefined;
    

    constructor(id?: number, titular_id?: number, semestre?: string, nImpreso?: string, razon?:
        string, ultimaFechaEntrega?: Date, estado?: string, foto_url?:string) {

            this.id = id;
            this.titular_id = titular_id;
            this.semestre = semestre;
            this.nImpreso = nImpreso;
            this.razon = razon;
            this.ultimaFechaEntrega = ultimaFechaEntrega;
            this.estado = estado;

            this.foto_url = foto_url;

    }

}
