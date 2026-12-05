"use strict";
function convertirRadianes(grados) {
    return grados * (Math.PI / 180);
}
export function seno(x) {
    return Math.sin(convertirRadianes(x));
}
export function coseno(x) {
    return Math.cos(convertirRadianes(x));
}
export function tangente(x) {
    return Math.tan(convertirRadianes(x));
}
export function logaritmoNatural(x) {
    return Math.log(x);
}
export function logaritmo(x) {
    return Math.log10(x);
}
export function raiz(x) {
    return Math.sqrt(x);
}
export function cuadrado(x) {
    return x ** 2;
}
export function potencia(x, y) {
    return x ** y;
}
