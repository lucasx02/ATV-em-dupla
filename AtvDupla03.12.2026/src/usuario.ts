export class usuario{
    matricula: string = "";
    nome: string = ""
    bloqueado: boolean = false;

    establoqueado(): boolean{
        return this.bloqueado;
    }
    bloquear(): void {
        this.bloqueado = true;
    }
}