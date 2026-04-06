abstract class Figura {

    abstract CalcularArea(): number;
}

class Circulo extends Figura {

    private _radio:number;
    constructor(radio:number) {
        super();
        this._radio = radio;
        
    }

    CalcularArea(): number {
       return Math.PI * this._radio **2;
    }
    get radio():number{
        return this._radio;
    } 
}
class Cuadrado extends Figura {

    private _lado:number;
    constructor(lado:number) {
        super();
        this._lado = lado;
        
    }

    CalcularArea(): number {
       return this._lado **2;
    }
    get lado():number{
        return this._lado;
    } 
}
class Triangulo extends Figura {

private _base:number;   
private _altura:number;
    constructor(base:number, altura:number) {
        super();
        this._base = base;
        this._altura = altura;
    }

    CalcularArea(): number {
       return (this._base * this._altura) / 2;
    }
    get base():number{
        return this._base;
    } 
}



const exec = new Triangulo(10,5);
const area = exec.CalcularArea();

console.log(`el area es: ${area}`);