import {AbstractProduct, Review} from "./abstractProduct";

type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";


export class Clothes extends AbstractProduct {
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
        private _sizes: Size[],
        private _activeSize: Size,
        private _material: string,
        private _color: string
    ) {
        super(id, name, description, price, brand, quantity, date, reviews, images);
        this._sizes = _sizes;
        this._activeSize = _activeSize;
        this._material = _material;
        this._color = _color;
    }


    get sizes(): Size[] {
        return this._sizes;
    }

    set sizes(value: Size[]) {
        this._sizes = value;
    }

    get activeSize(): Size {
        return this._activeSize;
    }

    set activeSize(value: Size) {
        this._activeSize = value;
    }

    get material(): string {
        return this._material;
    }

    set material(value: string) {
        this._material = value;
    }

    get color(): string {
        return this._color;
    }

    set color(value: string) {
        this._color = value;
    }

    addSize(size: Size): void {
        this.sizes.push(size);
    }

    deleteSize(size: Size): void {
        this.sizes = this.sizes.filter((s) => s !== size);
    }
}

