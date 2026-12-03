import emprestavel from "./emprestavel";
export abstract class itemacervo implements emprestavel {
    codigo: string = "";
    titulo: string = "";
    disponivel: boolean = "true";

    estadisponivel(): boolean {
        return this.disponivel;
    }
    marcaremprestado(): void{
        this.disponivel = false
    }
    marcardevolvido(): void{
        this.disponivel = true
    }
    abstract informaprazo(): number;
}