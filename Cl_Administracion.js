export default class Cl_Administracion {
    constructor(cantAntBill5, cantAntBill10, cantAntBill20) {
        this._cantAntBill5 = cantAntBill5;
        this._cantAntBill10 = cantAntBill10;
        this._cantAntBill20 = cantAntBill20;
        this._acCantBilletesActual = 0;
        this._acMontosTotales = 0.0;
        this._acCantBilletes20 = 0;
    }
    set cantAntBill5(cantAntBill5) {
        this._cantAntBill5 = cantAntBill5;
    }
    get cantAntBill5() {
        return this._cantAntBill5;
    }
    set cantAntBill10(cantAntBill10) {
        this._cantAntBill10 = cantAntBill10;
    }
    get cantAntBill10() {
        return this._cantAntBill10;
    }
    set cantAntBill20(cantAntBill20) {
        this._cantAntBill20 = cantAntBill20;
    }
    get cantAntBill20() {
        return this._cantAntBill20;
    }
    procesarAporte(aporte) {
        this._acCantBilletesActual += aporte.totalBilletesActual();
        this._acMontosTotales += aporte.montoTotalPersona();
        this._acCantBilletes20 += aporte.totalBilletes20();
    }
    totalBilletesFinal() {
        return this._cantAntBill5 + this._cantAntBill10 + this._cantAntBill20 + this._acCantBilletesActual;
    }
    totalDiaActual() {
        return this._acMontosTotales;
    }
    montoTotalDiaAnterior() {
        return (this._cantAntBill5 * 5) + (this._cantAntBill10 * 10) + (this._cantAntBill20 * 20);
    }
    totalFinal() {
        return this.montoTotalDiaAnterior() + this.totalDiaActual();
    }
    billete20() {
        return this._acCantBilletes20 + this._cantAntBill20;
    }
    porcentajeBilletes20() {
        return (this.billete20() / this.totalBilletesFinal()) * 100;
    }
}
