export class User {
    id?: number | null | undefined;
    name?: string | null | undefined;
    password?: string | null | undefined;
    rol_id?: number | null | undefined;

    constructor(id?: number, name?: string, password?: string, rol_id?: number) {
        this.id = id;
        this.name = name;
        this.password = password;
        this.rol_id = rol_id;
    }
}
