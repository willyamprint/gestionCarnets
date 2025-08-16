import { Programa } from "./programa";
import { Campus } from "./campus";
import { CampusPrograma } from "./campus-programa";


export class Titular {
    id?: number | null | undefined;
    nombre?: string | null | undefined;
    apellido?: string | null  | undefined;
    documento?: BigInt | null | undefined;
    cargo?: string | null | undefined;
    foto?: string | null | undefined;
    estado_foto?: string | null | undefined;
    celular?: bigint | null | undefined;
    programa_id?: number | null | undefined;
    campus_id?: number | null | undefined;
    user_id?: number | null | undefined;
    programa?:Programa;
    campus?:Campus;
    campus_programa?:CampusPrograma;
    

    constructor(id?:number, nombre?: string, apellido?: string, documento?: bigint, cargo?:string, foto?:string, estado_foto?: string,
    celular?: bigint, programa_id?:number, campus_is?: number, user_id?: number){
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.documento = documento;
        this.cargo = cargo;
        this.foto = foto,
        this.estado_foto = estado_foto;
        this.celular = celular;
        this.programa_id = programa_id;
        this.campus_id = campus_is;
        this.user_id = user_id;

    }
}
