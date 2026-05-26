// Código que viola LSP, Cuadrado no puede sustituir a Rectangulo porque cambia el comportamiento
/*
class Rectangulo {
    constructor(public ancho: number, public alto: number) {}
    
    setAncho(ancho: number): void {
        this.ancho = ancho;
    }            
    
    setAlto(alto: number): void {
        this.alto = alto;
    }
    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Cuadrado extends Rectangulo {
    constructor(lado: number) {
        super(lado, lado);
    }

    setAncho(ancho: number): void {
        this.ancho = ancho;
        this.alto = ancho; // Viola LSP - comportamiento inesperado
    }            
    
    setAlto(alto: number): void {
        this.alto = alto;
        this.ancho = alto; // Viola LSP - comportamiento inesperado
    }
}

// Este código falla porque Cuadrado no se comporta como Rectangulo
function probarRectangulo(rectangulo: Rectangulo): void {
    rectangulo.setAncho(5);
    rectangulo.setAlto(4);

    // Fallará con Cuadrado
    if (rectangulo.calcularArea() !== 20) {
        console.log("Comportamiento inesperado");
    } else {
        console.log("Area correcta: ", rectangulo.calcularArea());
    }
}

const rectangulo = new Rectangulo(0, 0);
const cuadrado = new Cuadrado(0);
probarRectangulo(rectangulo);
probarRectangulo(cuadrado);
*/

// Código corregido aplicando LSP, ahora ambas clases son sustituibles porque derivan de una abstracción común
abstract class Forma {
    abstract calcularArea(): number;
}

class Rectangulo extends Forma {
    constructor(private ancho: number, private alto: number) {
        super();
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Cuadrado extends Forma {
    constructor(private lado: number) {
        super();
        this.lado = lado;
    }

    calcularArea(): number {
        return this.lado ** 2;
    }
}

// Ahora ambas clases son sustituibles
function calcularAreaTotal(formas: Forma[]): number {
    return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
}

const formas = [new Rectangulo(5, 4), new Cuadrado(3)];
const areaTotal = calcularAreaTotal(formas);
console.log(`Área total: ${areaTotal}`);