function twoSum(arr, target) {
    let pointerIndex = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[pointerIndex] + arr[i] === target && pointerIndex !== i) return [pointerIndex, i];
        if (i === arr.length - 1 && pointerIndex !== arr.length - 1) {
            pointerIndex++;
            i = pointerIndex;
        }
    }
}

// console.log(twoSum([2, 7, 11, 15], 9))  // [0, 1]
// console.log(twoSum([3, 2, 4], 6))     // [1, 2]


function twoSumHashMap(arr, target) {
    const map = new Map();

    for (let i = 0; i < arr.length; i++) {
        map.set(arr[i], i);
    }

    for (let i = 0; i < arr.length; i++) {
        let secondNum = target - arr[i];
        if (map.get(secondNum)) {
            return [i, map.get(secondNum)];

        }
    }

}

// console.log(twoSumHashMap([2, 7, 11, 15], 9));
console.log(twoSumHashMap([3, 2, 4], 9));