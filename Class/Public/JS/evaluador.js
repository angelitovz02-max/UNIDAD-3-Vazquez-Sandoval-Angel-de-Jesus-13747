export function evaluar(expresion) {
    const coincidencias = expresion.match(/sin|cos|tan|sqrt|log|ln|\d+(?:\.\d+)?|[()+\-*/%^]/g);
    if (!coincidencias) {
        throw new Error("expresion no valida");
    }
    const tokens = coincidencias;
    if (!tokens || tokens.join("") !== expresion.replace(/\s/g, "")) {
        throw new Error("Expresión no válida");
    }
    let posicion = 0;
    function expresionSuma() {
        let valor = expresionProducto();
        while (tokens[posicion] === "+" || tokens[posicion] === "-") {
            const operador = tokens[posicion++];
            const siguiente = expresionProducto();
            valor = operador === "+"
                ? valor + siguiente
                : valor - siguiente;
        }
        return valor;
    }
    function expresionProducto() {
        let valor = expresionPotencia();
        while (tokens[posicion] === "*" || tokens[posicion] === "/") {
            const operador = tokens[posicion++];
            const siguiente = expresionPotencia();
            if (operador === "/" && siguiente === 0) {
                throw new Error("No se puede dividir entre cero");
            }
            valor = operador === "*"
                ? valor * siguiente
                : valor / siguiente;
        }
        return valor;
    }
    function expresionPotencia() {
        const base = expresionPrimaria();
        if (tokens[posicion] === "^") {
            posicion++;
            const exponente = expresionPotencia();
            return Math.pow(base, exponente);
        }
        return base;
    }
    function expresionPrimaria() {
        const token = tokens[posicion++];
        if (token === "(") {
            const valor = expresionSuma();
            if (tokens[posicion++] !== ")") {
                throw new Error("Falta cerrar un paréntesis");
            }
            return valor;
        }
        if (token === "-") {
            return -expresionPrimaria();
        }
        const funciones = ["sin", "cos", "tan", "sqrt", "log", "ln"];
        if (funciones.includes(token)) {
            if (tokens[posicion++] !== "(") {
                throw new Error("La función necesita paréntesis");
            }
            const numero = expresionSuma();
            if (tokens[posicion++] !== ")") {
                throw new Error("Falta cerrar un paréntesis");
            }
            switch (token) {
                case "sin":
                    return Math.sin(numero * Math.PI / 180);
                case "cos":
                    return Math.cos(numero * Math.PI / 180);
                case "tan":
                    return Math.tan(numero * Math.PI / 180);
                case "sqrt":
                    if (numero < 0) {
                        throw new Error("No existe raíz real de un número negativo");
                    }
                    return Math.sqrt(numero);
                case "log":
                    if (numero <= 0) {
                        throw new Error("LOG requiere un número positivo");
                    }
                    return Math.log10(numero);
                case "ln":
                    if (numero <= 0) {
                        throw new Error("LN requiere un número positivo");
                    }
                    return Math.log(numero);
            }
        }
        if (token === undefined || !/^\d+(?:\.\d+)?$/.test(token)) {
            throw new Error("Número no válido");
        }
        let valor = Number(token);
        while (tokens[posicion] === "%") {
            posicion++;
            valor /= 100;
        }
        return valor;
    }
    const resultado = expresionSuma();
    if (posicion !== tokens.length || !Number.isFinite(resultado)) {
        throw new Error("Expresión no válida");
    }
    return resultado;
}
