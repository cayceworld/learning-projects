// Task: Log Elements of a Generic Array
// Write a function that:

// - Takes an array of any type using generics
// - Logs each element in the array
// - Works for arrays of numbers, strings, and booleans
// - Preserves the type information of each element




function printElements <T> (array: T[]):void {
    array.forEach((element) => console.log(element)); 
}


printElements([1, 2, 3]);
printElements(['a', 'b', 'c']);
printElements([true, false]);