import { suma } from "./suma.js";
import { resta } from "./resta.js";
import { multiplicacion } from "./multiplicacion.js";
import { dividir } from "./dividir.js";
import { factorial } from "./factorial.js";
import { cuadrado, potencia } from "./cientifica.js";
import { evaluar } from "./evaluador.js";
const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const mensaje = document.getElementById("mensaje");
const expresionPantalla = document.getElementById("expresion");
const resultadoPantalla = document.getElementById("resultado");
const entradaExpresion = document.getElementById("entradaExpresion");
const historialOperaciones = document.getElementById("historialOperaciones");
const easterEgg = document.getElementById("easterEgg");
const cerrarEasterEgg = document.getElementById("cerrarEasterEgg");
function mostrar(operacion, valor) {
    if (!Number.isFinite(valor))
        throw new Error("El resultado no es válido");
    const valorFinal = Number(valor.toPrecision(10));
    expresionPantalla.textContent = operacion;
    resultadoPantalla.textContent = valorFinal.toString();
    agregarHistorial(operacion, valorFinal);
}
function agregarHistorial(operacion, valor) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = `${operacion} = ${valor}`;
    boton.addEventListener("click", () => {
        entradaExpresion.value = operacion;
        entradaExpresion.focus();
    });
    historialOperaciones.prepend(boton);
}
function ejecutar(accion) {
    try {
        accion();
        mensaje.textContent = "";
    }
    catch (error) {
        mensaje.textContent = error instanceof Error ? error.message : "Ocurrió un error";
    }
}
function conectar(id, accion) {
    const boton = document.getElementById(id);
    boton?.addEventListener("click", () => ejecutar(accion));
}
function insertarTexto(texto) {
    entradaExpresion.value += texto;
    entradaExpresion.focus();
}
function insertarFuncion(nombre) {
    insertarTexto(`${nombre}(`);
}
function obtenerNumeros() {
    if (numero1.value.trim() === "" || numero2.value.trim() === "") {
        throw new Error("Ingresa los dos números");
    }
    const n1 = Number(numero1.value);
    const n2 = Number(numero2.value);
    if (!Number.isFinite(n1) || !Number.isFinite(n2)) {
        throw new Error("Ingresa números válidos");
    }
    return { n1, n2 };
}
conectar("btnsuma", () => {
    const { n1, n2 } = obtenerNumeros();
    mostrar(`${n1} + ${n2}`, suma(n1, n2));
});
conectar("btnresta", () => {
    const { n1, n2 } = obtenerNumeros();
    mostrar(`${n1} - ${n2}`, resta(n1, n2));
});
conectar("btnmultiplicar", () => {
    const { n1, n2 } = obtenerNumeros();
    mostrar(`${n1} × ${n2}`, multiplicacion(n1, n2));
});
conectar("btndividir", () => {
    const { n1, n2 } = obtenerNumeros();
    if (n2 === 0)
        throw new Error("No se puede dividir entre cero");
    mostrar(`${n1} ÷ ${n2}`, dividir(n1, n2));
});
conectar("btnseno", () => insertarFuncion("sin"));
conectar("btncoseno", () => insertarFuncion("cos"));
conectar("btntangente", () => insertarFuncion("tan"));
conectar("btnraiz", () => insertarFuncion("sqrt"));
conectar("btnlogaritmo", () => insertarFuncion("log"));
conectar("btnlogaritmoNatural", () => insertarFuncion("ln"));
conectar("btnfactorial", () => {
    if (numero1.value.trim() === "")
        throw new Error("Ingresa un número en Número 1");
    const n = Number(numero1.value);
    mostrar(`${n}!`, factorial(n));
});
conectar("btncuadrado", () => {
    if (numero1.value.trim() === "")
        throw new Error("Ingresa un número en Número 1");
    const n = Number(numero1.value);
    mostrar(`${n}²`, cuadrado(n));
});
conectar("btnpotencia", () => {
    const { n1, n2 } = obtenerNumeros();
    mostrar(`${n1} ^ ${n2}`, potencia(n1, n2));
});
const botonesNumericos = ["btn0", "btn1", "btn2", "btn3", "btn4", "btn5", "btn6", "btn7", "btn8", "btn9"];
botonesNumericos.forEach((id, numero) => conectar(id, () => insertarTexto(String(numero))));
conectar("btnPunto", () => insertarTexto("."));
conectar("btnMas", () => insertarTexto("+"));
conectar("btnMenos", () => insertarTexto("-"));
conectar("btnMultiplicar", () => insertarTexto("*"));
conectar("btnDividir", () => insertarTexto("/"));
conectar("btnporcentaje", () => insertarTexto("%"));
conectar("btnparentesis1", () => insertarTexto("("));
conectar("btnparentesis2", () => insertarTexto(")"));
conectar("btnretroceso", () => {
    entradaExpresion.value = entradaExpresion.value.slice(0, -1);
    entradaExpresion.focus();
});
conectar("btnC", () => {
    entradaExpresion.value = "";
    expresionPantalla.textContent = "0";
    resultadoPantalla.textContent = "0";
});
conectar("btnAC", () => {
    entradaExpresion.value = "";
    numero1.value = "";
    numero2.value = "";
    expresionPantalla.textContent = "0";
    resultadoPantalla.textContent = "0";
});
conectar("btnlimpiarH", () => historialOperaciones.replaceChildren());
function comprobarEasterEgg() {
    if (entradaExpresion.value.trim() === "3747") {
        easterEgg.hidden = false;
        easterEgg.classList.add("visible");
        mensaje.textContent = "";
        return true;
    }
    return false;
}
conectar("btnEvaluar", () => {
    if (comprobarEasterEgg())
        return;
    const texto = entradaExpresion.value.trim();
    if (texto === "") {
        throw new Error("Escribe una expresión");
    }
    mostrar(texto, evaluar(texto));
});
entradaExpresion.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        evento.preventDefault();
        ejecutar(() => {
            if (comprobarEasterEgg())
                return;
            const texto = entradaExpresion.value.trim();
            if (!texto)
                throw new Error("Escribe una expresión");
            mostrar(texto, evaluar(texto));
        });
    }
});
cerrarEasterEgg.addEventListener("click", () => {
    easterEgg.classList.remove("visible");
    easterEgg.hidden = true;
    entradaExpresion.value = "";
    entradaExpresion.focus();
});
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !easterEgg.hidden) {
        easterEgg.classList.remove("visible");
        easterEgg.hidden = true;
    }
});
