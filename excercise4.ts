interface Producto {
    nombre: string;
    precio: number;
}

let productos: Producto[] = [
    { nombre: "Mouse", precio: 30 },
    { nombre: "Teclado", precio: 80 },
    { nombre: "Monitor", precio: 150 },
    { nombre: "USB", precio: 20 }
];

for (let i = 0; i < productos.length; i++) {
    if (productos[i].precio > 50) {
        console.log(productos[i]);
    }
}