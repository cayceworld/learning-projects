function groupBy(arr, fn) {
    const result = new Map();

    for (const elem of arr) {
        let key = fn(elem);

        if (result.has(key)) {
            result.set(key, [...result.get(key), elem]);
        } else {
            result.set(key, [elem])
        }
    }


    return result;
}

// console.log(groupBy([1, 2, 3, 4, 5], x => x % 2 === 0 ? 'even' : 'odd'));
// { odd: [1, 3, 5], even: [2, 4] }
// console.log(groupBy(['one', 'two', 'three'], x => x.length));
// { 3: ['one', 'two'], 5: ['three'] }

function groupBySimple(arr, fn) {
    const result = {};

    for (const elem of arr) {
        let key = fn(elem);

        if (result[key]) {
            result[key].push(elem);
        } else {
            result[key] = [elem];
        }
    }


    return result;
}

console.log(groupBySimple([1, 2, 3, 4, 5], x => x % 2 === 0 ? 'even' : 'odd'));
// { odd: [1, 3, 5], even: [2, 4] }
console.log(groupBySimple(['one', 'two', 'three'], x => x.length));
// { 3: ['one', 'two'], 5: ['three'] }