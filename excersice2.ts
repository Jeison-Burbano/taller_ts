//2.
function sumarElementos<T extends number>(arreglo: T[]): number {
    
    let suma = 0;

    for (let i = 0; i < arreglo.length; i++) {
        suma += arreglo[i];
    }

    return suma;
}

let numeros1 = [10, 20, 30, 40];

console.log(sumarElementos(numeros1)); // 100