type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

type RatingKey = "service" | "price" | "value" | "quality";

export interface Review {
    ID: string;
    author: string;
    date: Date;
    comment: string;
    rating: {
        [key in RatingKey]: unknown;
    };
    // rating: Record<RatingKey, unknown>
}


export class Product {
    private ID: string;
    // private id: string;
    private name: string;
    private description: string;
    private price: number;
    private brand: string;
    private sizes: Size[];
    private activeSize: Size;
    private quantity: number;
    private date: Date;
    private reviews: Review[];
    private images: string[];

    constructor(ID: string, name: string, description: string,
                price: number, brand: string, sizes: Size[], activeSize: Size,
                quantity: number, date: Date, reviews: Review[], images: string[]) {
        this.ID = ID;
        this.name = name;
        this.description = description;
        this.price = price;
        this.brand = brand;
        this.sizes = sizes;
        this.activeSize = activeSize;
        this.quantity = quantity;
        this.date = date;
        this.reviews = reviews;
        this.images = images;
    }


    getID(): string {
        return this.ID;
    }

    setID(value: string) {
        this.ID = value;
    }

    getName(): string {
        return this.name;
    }

    setName(value: string) {
        this.name = value;
    }

    getDescription(): string {
        return this.description;
    }

    setDescription(value: string) {
        this.description = value;
    }

    getPrice(): number {
        return this.price;
    }

    setPrice(value: number) {
        this.price = value;
    }

    getBrand(): string {
        return this.brand;
    }

    setBrand(value: string) {
        this.brand = value;
    }

    getSizes(): Size[] {
        return this.sizes;
    }

    setSizes(value: Size[]) {
        this.sizes = value;
    }

    getActiveSize(): Size {
        return this.activeSize;
    }

    setActiveSize(value: Size): void {
        this.activeSize = value;
    }

    getQuantity(): number {
        return this.quantity;
    }

    setQuantity(value: number) {
        this.quantity = value;
    }

    getDate(): Date {
        return this.date;
    }

    setDate(value: Date): void {
        this.date = value;
    }

    getReviews(): Review[] {
        return this.reviews;
    }

    setReviews(value: Review[]): void {
        this.reviews = value;
    }

    getImages(): string[] {
        return this.images;
    }

    setImages(value: string[]): void {
        this.images = value;
    }

    getReviewById(id: string): Review | null {
        const review = this.reviews.find((review) => review.ID === id);
        if (review) return review
        else return null;
    }

    getImage(index: number = 0): string {
        return this.images[index];
    }

    addSize(size: Size): void {
        this.sizes.push(size);
    }

    deleteSize(size: Size): void {
        this.sizes = this.sizes.filter((s) => s !== size);
    }

    addReview(review: Review): void {
        this.reviews.push(review);
    }

    deleteReview(id: string): void {
        this.reviews = this.reviews.filter((review) => review.ID !== id)
    }

    getAverageRating(): number {
        const averageRatingPerReview = [];

        for (const review of this.reviews) {
            const ratingNumbers = [];

            for (const key in review.rating) {
                const ratingKey = key as RatingKey;
                const value = review.rating[ratingKey]

                if (typeof value === "number") {
                    ratingNumbers.push(value);
                }
            }

            // for (const value of Object.values(review.rating)) {
            //     if (typeof value === "number") {
            //         ratingNumbers.push(value);
            //     }
            // }

            averageRatingPerReview.push(this.calculateAverageNumber(ratingNumbers))
        }

        return this.calculateAverageNumber(averageRatingPerReview);

    }

    calculateAverageNumber(nums: number[]): number {
        return nums.reduce((acc, num) => {
            return acc + num
        })
        // divide by length 
    }
}
