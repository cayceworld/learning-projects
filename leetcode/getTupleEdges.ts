// Task: Extract Tuple First and Last
// Write a function `getTupleEdges()` that:
// - Accepts a tuple of readonly strings (like ['apple', 'banana', 'cherry'])
// - Returns an object with two properties: `first` and `last`
// - `first` is the first element of the tuple
// - `last` is the last element of the tuple

// Constraints:
// - Use `T extends readonly string[]`
// - Use tuple indexing for return type

// Example usage:
const edges = getTupleEdges(['start', 'middle', 'end'] as const);
console.log(edges); // { first: 'start', last: 'end' }


function getTupleEdges <T extends readonly string[]> (array: T):{'first': T[0], 'last': T[number]}{
    return {'first':array[0], 'last': array[array.length -1]};
};

