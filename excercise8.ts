function obtenerUltimo<T>(arreglo: T[]): T {
    return arreglo[arreglo.length - 1];
}

let numeros = [10, 20, 30];
let textos = ["hola", "adios"];

console.log(obtenerUltimo(numeros)); // 30
console.log(obtenerUltimo(textos));  // "adios"