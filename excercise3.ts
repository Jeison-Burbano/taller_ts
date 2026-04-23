
interface Persona {
    nombre: string;
    edad: number;
    saludar(): string;
}


let persona1: Persona = {
    nombre: "Alex",
    edad: 20,
    saludar() {
        return "Hola, mi nombre es " + this.nombre + " y tengo " + this.edad + " años.";
    }
};

console.log(persona1.saludar());