import { Programa } from "./programa";
import { Campus } from "./campus";  

export class CampusPrograma {
    id?: number | null = null;
    programa?: Programa;
    campus?: Campus; 

    constructor(id?: number | null) {
        this.id = id;
    }
}
