export default class Cl_Aporte {
    constructor(cedula, cantBilletes5, cantBilletes10, cantBilletes20) {
        this._cedula = cedula;
        this._cantBilletes5 = cantBilletes5;
        this._cantBilletes10 = cantBilletes10;
        this._cantBilletes20 = cantBilletes20;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set cantBilletes5(cantBilletes5) {
        this._cantBilletes5 = cantBilletes5;
    }
    get cantBilletes5() {
        return this._cantBilletes5;
    }
    set cantBilletes10(cantBilletes10) {
        this._cantBilletes10 = cantBilletes10;
    }
    get cantBilletes10() {
        return this._cantBilletes10;
    }
    set cantBilletes20(cantBilletes20) {
        this._cantBilletes20 = cantBilletes20;
    }
    get cantBilletes20() {
        return this._cantBilletes20;
    }
    montoTotalPersona() {
        return (this._cantBilletes5 * 5) + (this._cantBilletes10 * 10) + (this._cantBilletes20 * 20);
    }
    totalBilletesActual() {
        return this._cantBilletes5 + this._cantBilletes10 + this._cantBilletes20;
    }
    totalBilletes20() {
        return this._cantBilletes20;
    }
}
