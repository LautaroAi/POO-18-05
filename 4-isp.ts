// Código que viola ISP,la interfaz Trabajador fuerza a Robot a implementar métodos que no necesita
/*
interface Trabajador {
    trabajar(): void;
    comer(): void;
    dormir(): void;
}

class Humano implements Trabajador{ 
    trabajar(): void { console.log("Humano trabajando") };
    comer(): void { console.log("Humano comiendo") };
    dormir(): void { console.log("Humano durmiendo") };
}

class Robot implements Trabajador{ 
    trabajar(): void { console.log("Robot trabajando") };
    comer(): void { console.log("Los robots no comen") }; // Violación ISP
    dormir(): void { console.log("Los robots no duermen") }; // Violación ISP
}
*/

// Código corregido aplicando ISP, interfaces pequeñas y específicas
interface Trabajador {
    trabajar(): void;
}

interface Comedor {
    comer(): void;
}

interface Durmiente {
    dormir(): void;
}

class Humano implements Trabajador, Comedor, Durmiente { 
    trabajar(): void { console.log("Humano trabajando") };
    comer(): void { console.log("Humano comiendo") };
    dormir(): void { console.log("Humano durmiendo") };
}

class Robot implements Trabajador { 
    trabajar(): void { console.log("Robot trabajando") };
}

// Uso
const humano = new Humano();
const robot = new Robot();

humano.trabajar();
humano.comer();
humano.dormir();
robot.trabajar();

// robot.comer() --> No existe - correcto según ISP
