interface Empleado {
    nombre: string;
    salario: number;
}

function evaluarSalario(emp: Empleado): string {
    
    if (emp.salario > 2000) {
        return emp.nombre + " tiene un salario alto";
    } else {
        return emp.nombre + " tiene un salario bajo";
    }
}

let empleado1: Empleado = {
    nombre: "Carlos",
    salario: 2500
};

console.log(evaluarSalario(empleado1));