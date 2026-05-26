// Código que viola DIP, está fuertemente acoplado a MySQL
/*
class MySQLDatabase {
    conectar(): void {
        console.log("Conectando a MySQL");
    }

    guardar(datos: string): void{
        console.log(`Guardando en MySQL: ${datos}`);
    }
}

class Aplicacion {
    private db: MySQLDatabase;
    constructor() {
        this.db = new MySQLDatabase();
    }

    procesarDatos(datos: string): void {
        this.db.conectar();        
        this.db.guardar(datos);            
    } 
}

const app = new Aplicacion();
app.procesarDatos("Datos importantes");
*/

// Código corregido aplicando DIP, depender de abstracciones, no de implementaciones concretas
interface BaseDeDatos {
    conectar(): void;
    guardar(datos: string): void;
}

class MySQLDatabase implements BaseDeDatos {
    conectar(): void { console.log("Conectando a MySQL"); }    
    guardar(datos: string): void { console.log(`Guardando en MySQL: ${datos}`); }        
}

class PostgreSQLDatabase implements BaseDeDatos {
    conectar(): void { console.log("Conectando a PostgreSQL"); }    
    guardar(datos: string): void { console.log(`Guardando en PostgreSQL: ${datos}`); }        
}

class Aplicacion {
    constructor(private db: BaseDeDatos) {} //Dependencia de abstracción

    procesarDatos(datos: string): void {
        this.db.conectar();        
        this.db.guardar(datos);            
    }
}

// Uso - Ahora podemos cambiar fácilmente la base de datos
const mysqlDB = new MySQLDatabase();
const postgresDB = new PostgreSQLDatabase();

const app1 = new Aplicacion(mysqlDB);
const app2 = new Aplicacion(postgresDB);

app1.procesarDatos("Datos importantes");
app2.procesarDatos("Datos importantes");