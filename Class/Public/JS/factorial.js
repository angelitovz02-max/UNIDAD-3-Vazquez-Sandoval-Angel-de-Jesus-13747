"use strict";
export function factorial(n) {
    if (n < 0 || !Number.isInteger(n) || n > 170) {
        throw new Error("El factorial requiere un entero no negativo entre 0 y 170");
    }
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}
