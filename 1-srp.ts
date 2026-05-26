// Código que viola SRP: tiene múltiples responsabilidades
/* 
class Usuario {
    constructor(public nombre: string, public email: string) { }
    
    // Lógica para guardar en base de datos
    guardarUsuario(): void {
        console.log(`Guardando ${this.nombre} en BD`);
    }

    // Lógica para enviar email
    enviarEmail(mensaje: string): void {
    console.log(`Enviando email a ${this.email}: ${mensaje}`);
    }

    // Lógica de validación
    validarEmail(): boolean {
        return this.email.includes('@');
    }
}
*/

// Código corregido aplicando SRP, cada clase tiene una única responsabilidad
class Usuario {
    constructor(public nombre: string, public email: string) { }
    
    validarEmail(): boolean {
        return this.email.includes('@');
    }
}

class UsuarioRepositorio {
    guardar(usuario: Usuario): void {
        console.log(`Guardando ${usuario.nombre} en BD`);
    }

    cargar(id: number): Usuario | null {
        // Lógica para cargar usuario
        return null;
    }
}

class EmailService {
    enviarEmail(usuario: Usuario, mensaje: string): void {
        console.log(`Enviando emial a ${usuario.email}: ${mensaje}`);
    }
}

// Uso
const usuario = new Usuario("Juan", "juan@email.com");
const repositorio = new UsuarioRepositorio();
const email_service = new EmailService();

repositorio.guardar(usuario);
email_service.enviarEmail(usuario, "Bienvenido!");