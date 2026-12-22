// WARM-UP: from memory, no copying
const prices = [12, 5, 30, 8];

// 1. total of all prices, using reduce
const totalPrice = prices.reduce((acc, currentValue) => acc + currentValue);
console.log(totalPrice);

// 2. the first price greater than 10, one value, not an array
const greaterTen = prices.find((value) => value > 10);
console.log(greaterTen);

// 3. true or false: is there any price below 6?
const belowSixExist = prices.some((value) => value < 6);
console.log(belowSixExist);

// 4. true or false: is every price above 4?
const isAboveFour = prices.every((value) => value > 4);
console.log(isAboveFour);

// 5. new array of prices with 10 added to each
const newPrices = prices.map((value) => value + 10);
console.log(newPrices);