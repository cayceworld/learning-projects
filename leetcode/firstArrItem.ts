// Task: Write a function `firstItem` that:
// - Takes an argument of type T
// - T must be an array-like object (i.e. has `length` and indexable keys)
// - Returns the first item: T[0]


function firstArrItem< T extends any[]> (arr: T):T[0]{
    console.log(arr[0])
    return arr[0]; 
};


firstItem([10, 20, 30]);             // expected: 10
//firstItem("hello");                 // expected: "h"
//firstItem({ 0: "a", 1: "b", length: 2 }); // expected: "a"
