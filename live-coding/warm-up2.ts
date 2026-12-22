// 1. getLength: constrain T to anything that has a numeric `length`.
//    getLength("abc")   -> ok
//    getLength([1, 2])  -> ok
//    getLength(5)       -> must be a type error

function getLength<T extends { length: number }>(arg: T): number {
    return arg.length;
}

// 2. last: generic function that returns the last element of an array.
//    The return type must be honest about an empty array.
//    last([1, 2, 3])  -> 3
//    last([])         -> undefined
function last<T>(arg: T[]): T | undefined {
    return arg[getLength(arg) - 1]
}


// 3. Pair: generic type with two type parameters, describing a tuple of two elements.
//    const p: Pair<string, number> = ["age", 28];
type Pair = [string, number];