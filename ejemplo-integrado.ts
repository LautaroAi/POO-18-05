// Ejemplo Integrado - Sistema de Notificaciones

// DIP + ISP
interface Notificador {
    enviar(mensaje: string): void;
}


// Implementaciones concretas
class EmailNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando email: ${mensaje}`);
    }
}

class SMSNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando SMS: ${mensaje}`);
    }
}

class PushNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando psuh: ${mensaje}`);
    }
}


// OCP - Abierto para extensión
class ServicioNotificaciones {
    private notificaciones: Notificador[] = [];

    agregarNotificador(notificador: Notificador): void {
        this.notificaciones.push(notificador);
    }

    notificarTodos(mensaje: string): void {
        for (const notificador of this.notificaciones) {
            notificador.enviar(mensaje);
        }
    }
}


// SRP - Cada clase tiene una responsabilidad única
class Usuario {
    constructor(public nombre: string, public email: string) {}
}


// Uso del sistema
const servicio = new ServicioNotificaciones();
servicio.agregarNotificador(new EmailNotificador());
servicio.agregarNotificador(new SMSNotificador());
servicio.agregarNotificador(new PushNotificador());

const usuarioAna = new Usuario("Ana", "ana@email.com");
servicio.notificarTodos(`Bienvenida ${usuarioAna.nombre}!`);
