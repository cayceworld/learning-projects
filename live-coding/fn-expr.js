// 1. declaration
function double(x) {
    return x * 2;
}

// 2. function expression: store an unnamed `function` in a const called double2
const double2 = function (x) {
    return x * 2;
}
// 3. arrow function: store an arrow in a const called double3
const double3 = (x) => x * 2;
// 4. inline: do not create any variable, pass the function directly into map
//    [1, 2, 3].map(...) must give [2, 4, 6]
//    Write it twice: once with the `function` keyword, once with an arrow.
[1, 2, 3].map((num) => num * 2);
console.log([1, 2, 3].map(function (num){ return  num * 2}))

