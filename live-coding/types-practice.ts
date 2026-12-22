// TASK: types from memory, no copying

// 1. a variable `ids` that is an array of numbers
const ids: number[] = [];

// 2. a variable `mixed` that is an array of strings or numbers
const mixed: (string | number)[] = [];

// 3. a type `User` with: name (string), age (number), email (optional string)
type User = {
    name: string;
    age: number;
    email?: string;
}

// 4. a function `getFirst` that takes an array of numbers and returns the first one
function getFirst<T>(items: T[]): T | undefined {
    return items[0]
}

// 5. a variable `pair` that is a tuple: a string and then a number
const pair: [string, number] = ['this', 23];


// 1. a type `ApiResponse<T>` with: data (of type T), error (optional string)
type ApiResponse<T> = {
    data: T;
    error?: string;
}

// 2. a variable `userResponse` of type ApiResponse<User>, with realistic values
const userResponse: ApiResponse<User> = {
    data: {
        name: 'John',
        age: 23,
        email: 'johnmc@gmail.com'
    }
}

// 3. a variable `idsResponse` of type ApiResponse<number[]>
const idsResponse: ApiResponse<number[]> = {
    data: [23, 22, 21, 28],
    error: 'Your data should contain at least 5 values!'
}

// Write a generic function `findById` that takes:
//   - items: an array of T, where T must have an id (number)
//   - id: number
// and returns the matching item, or undefined if there is none.
// Test it with two arrays of different object shapes, for example
// users { id, name } and products { id, price }.

const users = [
    {name: 'john', id: 1},
    {name: 'bill', id: 2}
];

const products = [
    {id: 5, price: 28},
    {id: 6, price: 29}
]


function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
    return items.find((item) => item.id === id)
}

console.log(findById(products, 5));