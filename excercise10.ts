interface Respuesta<T> {
    data: T;
    status: string;
}

let respuestaTexto: Respuesta<string> = {
    data: "Operación exitosa",
    status: "ok"
};

let respuestaNumero: Respuesta<number> = {
    data: 200,
    status: "ok"
};

console.log(respuestaTexto);
console.log(respuestaNumero);