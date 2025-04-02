// Task: Compare Two Generic Type Usages
// Write two separate functions:

// 1. One function that accepts an array of any type and logs each item individually
//    - The type parameter should represent a single element

// 2. Another function that accepts a full value (which might be an array)
//    - It should treat the entire input as one value and just log it

// Then:
// - Call both functions with an array of objects
// - Observe how the inferred generic type behaves differently in each case
// - Confirm your understanding of when T means "element type" vs "entire input"


function logElements <T> (array: T[]): void {
    array.forEach((element) => console.log('this is:', element));
};

function logArray <T> (array: T): void {
    console.log(array); 
};


const invitedGroup = [
    {person: 'Женьок', age: 25, invited: true},
    {person: 'Капузочка', age: 25, invited: true},
    {person: 'Борода', age: 26, ivited: false}
    ]


logElements(invitedGroup);
logArray(invitedGroup); 