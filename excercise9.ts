class Estudiante {

    nombre: string;
    nota: number;

    constructor(nombre: string, nota: number) {
        this.nombre = nombre;
        this.nota = nota;
    }

    aprobar(): string {
        if (this.nota >= 3) {
            return this.nombre + " aprobó";
        } else {
            return this.nombre + " no aprobó";
        }
    }
}

let estudiante1 = new Estudiante("Laura", 3.5);
let estudiante2 = new Estudiante("Pedro", 2.5);

console.log(estudiante1.aprobar()); 
console.log(estudiante2.aprobar()); 