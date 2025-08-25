/* Los aportes a la asociación egresados del decanato se realizan en billetes de $5, $10 y $20. Cuando llega una persona a aportar 
proporciona su cédula y cantidad de billetes que entregará de cada denomicación. La administración guarda la cantidad de billetes por
denominación acumulados hasta el día anterior. Se desea conocer:

a) Monto total aportado por cada persona.
b) Total reunido en el día.
c) Total incluyendo lo de días anteriores
d) porcentaje de billetes de 20 en relación a la cantidad total de billetes.

La salida corresponde a los siguientes datos de la persona que aporta (Cédula, cantidad billetes de 5$, cantidad billetes de 10$ y
cantidad billetes de 20$:

a) (12.122.344, 2, 1, 0)
b) (33.144.567, 2, 3, 2)
c) (31.123.456, 1, 2, 3)

Cantidad de billetes de 5$ acumulados hasta el día anterior: 5
Cantidad de billetes de 10$ acumulados hasta el día anterior: 10
Cantidad de billetes de 20$ acumulados hasta el día anterior: 5 */

import Cl_Aporte from "./Cl_Aporte";
import Cl_Administracion from "./Cl_Administracion";

let aporte1: Cl_Aporte = new Cl_Aporte("12.122.344", 2, 1, 0);
let aporte2: Cl_Aporte = new Cl_Aporte("33.144.567", 2, 3, 2);
let aporte3: Cl_Aporte = new Cl_Aporte("31.123.456", 1, 2, 3);

let admin: Cl_Administracion = new Cl_Administracion(5, 10, 5);
admin.procesarAporte(aporte1);
admin.procesarAporte(aporte2);
admin.procesarAporte(aporte3);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> APORTES AMIGOS DCyT </h1>`;
    salida.innerHTML += `<p> Monto total aportado por la persona con cédula ${aporte1.cedula}: ${aporte1.montoTotalPersona().toFixed(2)}$ </p>`
    salida.innerHTML += `<p> Monto total aportado por la persona con cédula ${aporte2.cedula}: ${aporte2.montoTotalPersona().toFixed(2)}$ </p>`
    salida.innerHTML += `<p> Monto total aportado por la persona con cédula ${aporte3.cedula}: ${aporte3.montoTotalPersona().toFixed(2)}$ </p>`
    salida.innerHTML += `<p> Total reunido en el día: ${admin.totalFinal().toFixed(2)}$ </p>`
    salida.innerHTML += `<p> Porcentaje de billetes de 20: ${admin.porcentajeBilletes20().toFixed(2)}% </p>`
} else {
    console.log("Elemento no encontrado");
}