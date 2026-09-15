import {Clothes} from "./clothes";
import {searchProducts, sortProduct} from "./productFunction";
import {Review} from "./abstractProduct";

const reviews: Review[] = [
    {
        ID: "001",
        author: "John",
        date: new Date("2026-09-01"),
        comment: "Very good product.",
        rating: {
            service: 5,
            price: 4,
            value: 5,
            quality: 5
        }
    },
    {
        ID: "002",
        author: "Anna",
        date: new Date("2026-09-03"),
        comment: "Good quality, reasonable price.",
        rating: {
            service: 4,
            price: 5,
            value: 4,
            quality: 5
        }
    },
    {
        ID: "003",
        author: "Mike",
        date: new Date("2026-09-05"),
        comment: "Could be better.",
        rating: {
            service: 3,
            price: 3,
            value: 4,
            quality: 3
        }
    }
];

const productOne = new Clothes('002', 'btest', 'this is test', 23,
    'prius', 1, new Date, reviews, ['abc', 'bca'], ["M", "S"], "M", "plastic", "red");
const productTwo = new Clothes('001', 'amy prod', 'this is text', 18,
    'prius', 1, new Date, reviews, ['abc', 'bca'], ["M", "S"], "S", "cotton", "blue");


console.log({product: productOne})
console.log("review:", productOne.getReviewById("001"));
console.log("image:", productOne.getImage());
console.log("size:", productOne.sizes);

productOne.addSize('XXL');
console.log("size:", productOne.sizes);
productOne.deleteSize('XXL');
console.log("size:", productOne.sizes);

console.log("reviews:", productOne.getReviews())
productOne.addReview(reviews[2]);
console.log("reviews:", productOne.getReviews())
productOne.deleteReview("003")
console.log("reviews:", productOne.getReviews())

console.log('average rating:', productOne.getAverageRating())

console.log("search result:", searchProducts([productOne, productTwo], 'tex'));

console.log("sort result:", sortProduct([productOne, productTwo], 'id'));
console.log("sort result:", sortProduct([productOne, productTwo], 'name'));
console.log("sort result:", sortProduct([productOne, productTwo], 'price'));

