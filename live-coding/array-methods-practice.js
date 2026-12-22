// TASK: array methods, write each from memory (no copying), console.log each result
const nums = [1, 2, 3, 4, 5, 6];

// 1. new array with every number doubled
const doubled = nums.map((num) => num * 2);
// console.log('doubled:', doubled);

// 2. only the even numbers
const even = nums.filter((num) => num % 2 === 0)
// console.log('even:', even)

// 3. the sum of all numbers
const sum = nums.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
// console.log('sum:', sum)

// 4. the first number greater than 3
const greaterThree = nums.find((num) => num > 3);
// console.log('greaterThree:', greaterThree);

// 5. true or false: is there any number greater than 5?
const greaterFive = nums.some((num) => num > 5);
// console.log('greaterFive:', greaterFive);

// 6. true or false: are all numbers greater than 0?
const greaterZero = nums.every((num) => num > 0);
// console.log('greaterZero:', greaterZero);

// 7. flatten fully: [[1, 2], [3, [4]]]  ->  [1, 2, 3, 4]
const numsNested = [1, 2, [3, 4, [5, [6]]]];
const numsOneLevel = numsNested.flat(Infinity);
// console.log('numsOneLevel:', numsOneLevel)

// 8. the biggest number using reduce, without Math.max (should print 6)
const biggestNumber = nums.reduce((accumulator, currentValue) => accumulator < currentValue ? currentValue : accumulator);
// console.log('biggestNumber:', biggestNumber)

// 9. how many numbers are even, using reduce (should print 3)
const evenNumberCounter = nums.reduce((accumulator, currentValue) => currentValue % 2 === 0 ? accumulator + 1 : accumulator, 0);
// console.log('evenNumberCounter:', evenNumberCounter);

// MIXED: choose the method yourself, console.log each result
const users = [
    {name: 'Anna', age: 25, active: true},
    {name: 'Piotr', age: 17, active: false},
    {name: 'Kasia', age: 31, active: true},
];

// 10. array of only the names
const userNames = users.map((user) => user.name);
console.log('userNames', userNames)

// 11. only the active users
const activeUsers = users.filter((user) => user.active);
console.log('activeUsers', activeUsers);

// 12. the user named 'Kasia' (one object, not an array)
const targetUser = users.find((user) => user.name === 'Kasia');
console.log('targetUser', targetUser);

// 13. true or false: is every user an adult (age >= 18)?
const isEveryAdult = users.every((user) => user.age >= 18);
console.log('isEveryAdult', isEveryAdult);

// 14. the total age of all users
const totalAge = users.reduce((accumulator, currentValue) => accumulator + currentValue.age, 0);
console.log(totalAge);