import {Clothes} from "./clothes";
import {Review} from "./abstractProduct";
import {Electronics} from "./electronics";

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

const clothesOne = new Clothes('001', 'btest', 'this is test', 23,
    'prius', 1, new Date, reviews, ['abc', 'bca'], ["M", "S"], "M", "plastic", "red");
const clothesTwo = new Clothes('002', 'amy prod', 'this is text', 18,
    'prius', 1, new Date, reviews, ['abc', 'bca'], ["M", "S"], "S", "cotton", "blue");

const electronicsOne = new Electronics('001', 'btest', 'this is test', 18,
    'prius', 1, new Date, reviews, ['abc', 'bca'], 12, 41);
const electronicsTwo = new Electronics('002', 'amy prod', 'this is text', 18,
    'prius', 1, new Date, reviews, ['abc', 'bca'], 23, 25);

console.log(electronicsTwo.getOrSet("name"));
