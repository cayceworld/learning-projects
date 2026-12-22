function deepEqual(objectOne, objectTwo) {
    let result;

    if (typeof objectOne !== 'object' && objectOne !== objectTwo) return false;
    else if (objectOne === objectTwo) return true;

    if (objectOne === null && objectTwo === null) return true;
    if (objectOne === null || objectTwo === null) return false;

    if (Object.keys(objectOne).length !== Object.keys(objectTwo).length) return false;

    for (const key in objectOne) {
        if (typeof objectOne[key] === 'object') {
            result = deepEqual(objectOne[key], objectTwo[key]);
        } else {
            result = objectOne[key] === objectTwo[key];
        }
        if (!result) break;
    }

    return result;
}

console.log(deepEqual({a: 1, b: {c: 2}}, {a: 1, b: {c: 2}})) // true
console.log(deepEqual({a: 1}, {a: 2})) // false
console.log(deepEqual({a: 1, b: 3}, {a: 1, b: 2}));
console.log(deepEqual(1, 1));
console.log(deepEqual(null, null));