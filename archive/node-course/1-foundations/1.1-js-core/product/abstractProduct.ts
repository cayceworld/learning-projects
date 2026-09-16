type RatingKey = "service" | "price" | "value" | "quality";

export interface Review {
    ID: string;
    author: string;
    date: Date;
    comment: string;
    rating: Record<RatingKey, unknown>
}

export abstract class AbstractProduct {
    protected constructor(
        private id: string,
        private name: string,
        private description: string,
        private price: number,
        private brand: string,
        private quantity: number,
        private date: Date,
        private reviews: Review[],
        private images: string[]
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.brand = brand;
        this.quantity = quantity;
        this.date = date;
        this.reviews = reviews;
        this.images = images;
    }


    getId(): string {
        return this.id;
    }

    setID(value: string) {
        this.id = value;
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

            for (const value of Object.values(review.rating)) {
                if (typeof value === "number") {
                    ratingNumbers.push(value);
                }
            }

            averageRatingPerReview.push(this.calculateAverageNumber(ratingNumbers))
        }

        return this.calculateAverageNumber(averageRatingPerReview);

    }

    calculateAverageNumber(nums: number[]): number {
        return nums.reduce((acc, num) => {
            return acc + num
        }) / nums.length;
    }

    getFullInformation(): string {
        return `name: ${this.getName()}, id: ${this.getId()}\n` +
            `description: ${this.getDescription()}, quantity: ${this.getQuantity()}\n` +
            `reviews: ${this.getReviews()}, images: ${this.getImages()}\n` +
            `date: ${this.getDate()}, brand: ${this.getBrand()}.`;
    }

    getPriceForQuantity(productsNumber: number): number {
        return productsNumber * this.price;
    }

    getOrSet<K extends keyof AbstractProduct>(property: K, value?: AbstractProduct[K]): AbstractProduct[K] | void {
        if (value === undefined) {
            return this[property];
        }
        this[property] = value;
    }
}