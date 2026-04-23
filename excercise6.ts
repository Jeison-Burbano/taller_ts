class CuentaBancaria {
    
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

       depositar(monto: number): void {
        this.saldo += monto;
        console.log("Depósito realizado. Nuevo saldo: " + this.saldo);
    }

    retirar(monto: number): void {
        if (monto > this.saldo) {
            console.log("No hay suficiente saldo");
        } else {
            this.saldo -= monto;
            console.log("Retiro realizado. Nuevo saldo: " + this.saldo);
        }
    }

}

let cuenta = new CuentaBancaria(1000);

cuenta.depositar(500);  
cuenta.retirar(300);    
cuenta.retirar(2000);  