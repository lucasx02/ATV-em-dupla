export interface emprestavel{
    estadisponivel():boolean;
    marcaremprestado():void;
    marcardevolvido():void;
    informaprazo():Int16Array;
}
