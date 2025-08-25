import Cl_Aporte from "./Cl_Aporte";

export default class Cl_Administracion {
    private _cantAntBill5: number;
    private _cantAntBill10: number;
    private _cantAntBill20: number;
    private _acCantBilletesActual: number;
    private _acMontosTotales: number;
    private _acCantBilletes20: number;

    constructor (cantAntBill5: number, cantAntBill10: number, cantAntBill20: number) {
        this._cantAntBill5 = cantAntBill5;
        this._cantAntBill10 = cantAntBill10;
        this._cantAntBill20 = cantAntBill20;
        this._acCantBilletesActual = 0;
        this._acMontosTotales = 0.0;
        this._acCantBilletes20 = 0;
    }

    set cantAntBill5 (cantAntBill5: number) {
        this._cantAntBill5 = cantAntBill5;
    }

    get cantAntBill5 (): number {
        return this._cantAntBill5;
    }

    set cantAntBill10 (cantAntBill10: number) {
        this._cantAntBill10 = cantAntBill10;
    }

    get cantAntBill10 (): number {
        return this._cantAntBill10;
    }

    set cantAntBill20 (cantAntBill20: number) {
        this._cantAntBill20 = cantAntBill20;
    }

    get cantAntBill20 (): number {
        return this._cantAntBill20;
    }

    procesarAporte (aporte: Cl_Aporte): void {

        this._acCantBilletesActual += aporte.totalBilletesActual();
        this._acMontosTotales += aporte.montoTotalPersona();
        this._acCantBilletes20 += aporte.totalBilletes20();
    }

    totalBilletesFinal(): number {
        return this._cantAntBill5 + this._cantAntBill10 + this._cantAntBill20 + this._acCantBilletesActual;
    }

    totalDiaActual(): number {
        return this._acMontosTotales;
    }
    
    montoTotalDiaAnterior(): number {
        return (this._cantAntBill5 * 5) + (this._cantAntBill10 * 10) + (this._cantAntBill20 * 20);
    }
    
    totalFinal(): number {
        return this.montoTotalDiaAnterior() + this.totalDiaActual();
    }

    billete20(){
        return this._acCantBilletes20 + this._cantAntBill20;
    }
    porcentajeBilletes20(): number {
        return (this.billete20() /this.totalBilletesFinal()) * 100;
    }
}