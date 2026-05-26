// Código que viola OCP, cada nueva forma requiere modificar esta clase

/*
class CalculadoraArea {
    calcularArea(forma: string, datos: { radio?: number, ancho?: number, alto?: number, base?: number, altura?: number }): number {
        if (forma === "circulo") {
            return 3.1416 * (datos.radio! ** 2);
        } else if (forma === "rectangulo") {
            return datos.ancho! * datos.alto!;
        } else if (forma === "triangulo") {
            return (datos.base! * datos.altura! / 2);
        }
        return 0;
    }
}
*/

// Código corregido aplicando OCP, abierto para extensión y cerrado para modificación
abstract class Forma {
    abstract calcularArea(): number;
}

class Circulo extends Forma {
    constructor(private radio: number) {
        super();
        this.radio = radio;
    }
    calcularArea(): number {
        return 3.1416 * this.radio ** 2;
    }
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

class Triangulo extends Forma {
    constructor(private base: number, private altura: number) {
        super();
        this.base = base;
        this.altura = altura;
    }
    calcularArea(): number {
        return this.base * this.altura / 2;
    }
}

class CalculadoraArea {
    calcularAreaTotal(formas: Forma[]): number {
        return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
    }
}

// Uso - Ahora podemos agregar nuevas formas sin modificar CalculadoraArea
const formas = [
    new Circulo(5),
    new Rectangulo(4, 6),
    new Triangulo(3, 8)
];

const calculadora = new CalculadoraArea();
const areaTotal = calculadora.calcularAreaTotal(formas);
console.log(`Área total: ${areaTotal}`);