let dato: number | string;

function procesarDato<T extends number | string>(valor: T): T {

    if ((valor as number).toFixed !== undefined) {
        let resultado = (valor as number) * 2;
        return resultado as T;
    }

    let texto = (valor as string).toUpperCase();
    return texto as T;
}

dato = 10;
console.log(procesarDato(dato)); 

dato = "hola";
console.log(procesarDato(dato)); 