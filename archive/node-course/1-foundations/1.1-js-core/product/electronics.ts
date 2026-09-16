import {AbstractProduct, Review} from "./abstractProduct";

export class Electronics extends AbstractProduct {
    constructor(
        id: string,
        name: string,
        description: string,
        price: number,
        brand: string,
        quantity: number,
        date: Date,
        reviews: Review[],
        images: string[],
        private _warranty: number,
        private _power: number
    ) {
        super(id, name, description, price, brand, quantity, date, reviews, images);
        this._warranty = _warranty;
        this._power = _power;
    }

    get warranty(): number {
        return this._warranty;
    }

    set warranty(value: number) {
        this._warranty = value;
    }

    get power(): number {
        return this._power;
    }

    set power(value: number) {
        this._power = value;
    }
}