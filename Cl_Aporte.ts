export default class Cl_Aporte {
    private _cedula: string;
    private _cantBilletes5: number;
    private _cantBilletes10: number;
    private _cantBilletes20: number;

    constructor(cedula: string, cantBilletes5: number, cantBilletes10: number, cantBilletes20: number) {
        this._cedula = cedula;
        this._cantBilletes5 = cantBilletes5;
        this._cantBilletes10 = cantBilletes10;
        this._cantBilletes20 = cantBilletes20;
    }

    set cedula (cedula: string) {
        this._cedula = cedula;
    }

    get cedula (): string {
        return this._cedula;
    }

    set cantBilletes5 (cantBilletes5: number) {
        this._cantBilletes5 = cantBilletes5;
    }

    get cantBilletes5 (): number {
        return this._cantBilletes5;
    }

    set cantBilletes10 (cantBilletes10: number) {
        this._cantBilletes10 = cantBilletes10;
    }

    get cantBilletes10 (): number {
        return this._cantBilletes10;
    }

    set cantBilletes20 (cantBilletes20: number) {
        this._cantBilletes20 = cantBilletes20;
    }

    get cantBilletes20 (): number {
        return this._cantBilletes20;
    }

    montoTotalPersona(): number {
        return (this._cantBilletes5 * 5) + (this._cantBilletes10 * 10) + (this._cantBilletes20 * 20);
    }

    totalBilletesActual(): number {
        return this._cantBilletes5 + this._cantBilletes10 + this._cantBilletes20;
    }

    totalBilletes20(): number {
        return this._cantBilletes20;
    }
}