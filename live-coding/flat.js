// Write `myFlat(arr)` that flattens an array of any depth.
// myFlat([1, [2, [3, [4]]], 5])  ->  [1, 2, 3, 4, 5]
// Do not use the built-in .flat()

const array = [1, [2, [3, [4]]], 5];


function myFlat(arr, depth = 1) {
    const result = [];

    for (const item of arr) {
        if (Array.isArray(item) && depth > 0) {
            result.push(...myFlat(item, depth - 1))
        } else {
            result.push(item);
        }
    }

    return result;
}

console.log(myFlat(array, Infinity))