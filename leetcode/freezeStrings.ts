// Task: Make a function freezeStrings()
// Write a function freezeStrings() that:
// 1. Accepts an array of strings
// 2. Ensures the input is not modified inside the function
// 3. Returns a new array where all strings are uppercased

// Use `readonly` to enforce immutability of input

// Example:
const input = ['a', 'b', 'c'] as const;
const result = freezeStrings(input);
// result: ['A', 'B', 'C']
console.log(result); 

function freezeStrings<T extends readonly ['a', 'b', 'c']> (array: T): string[]{
    const result = []; 
    
    array.forEach((element) => {
        result.push(element.toUpperCase());
    });
    
    return result; 
}

