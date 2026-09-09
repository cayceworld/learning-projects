import {Product, Review} from "./product";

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

const product = new Product('001', 'test', 'this is test', 23,
    'prius', ["M", "S"], "M", 1, new Date(), reviews, ['abc', 'bca']);


console.log({product})
console.log("review:", product.getReviewById("001"));
console.log("image:", product.getImage());
console.log("size:", product.getSizes());

product.addSize('XXL');
console.log("size:", product.getSizes());
product.deleteSize('XXL');
console.log("size:", product.getSizes());

console.log("reviews:", product.getReviews())
product.addReview(reviews[2]);
console.log("reviews:", product.getReviews())
product.deleteReview("003")
console.log("reviews:", product.getReviews())

console.log('average rating:', product.getAverageRating())