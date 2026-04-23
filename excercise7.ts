interface Empleado {
    nombre: string;
    salario: number;
}

interface Empresa {
    empleados: Empleado[];
}

function mostrarEmpleados(emp: Empresa): void {
    for (let i = 0; i < emp.empleados.length; i++) {
        console.log(emp.empleados[i].nombre);
    }
}

let miEmpresa: Empresa = {
    empleados: [
        { nombre: "Carlos", salario: 2000 },
        { nombre: "Ana", salario: 3000 },
        { nombre: "Luis", salario: 1500 }
    ]
};

mostrarEmpleados(miEmpresa);