"use strict"

function convertirRadianes(grados:number):number{
    return grados*(Math.PI/180);
}
export function seno(x:number):number{
    return Math.sin(convertirRadianes(x));
}

export function coseno(x:number):number{
    return Math.cos(convertirRadianes(x));
}
export function tangente(x:number):number{
    return Math.tan(convertirRadianes(x));
}

export function logaritmoNatural(x:number):number{
    return Math.log(x);
}
export function logaritmo(x:number):number{
    return Math.log10(x);
}

export function raiz(x:number):number{
    return Math.sqrt(x);
}

export function cuadrado(x:number):number{
    return x**2;
}

export function potencia(x:number, y:number):number{
    return x**y ;
}