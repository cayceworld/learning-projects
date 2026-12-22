// WARM-UP: from memory
// 1. generic function `getFirst<T>` that returns the first item of an array of T,
//    or undefined if the array is empty
function getFirst<T>(arr: T[]): T | undefined {
    return arr[0];
}

// 2. type `ApiResponse<T>` with: data (T), error (optional string)
type ApiResponse<T> = {
    data: T;
    error?: string;
}

// 3. a variable `pair` that is a tuple: a number, then a boolean
const pair: [number, boolean] = [23, false];

// 4. function `findById` that works for any array of objects with a numeric `id`
//    and returns the matching item or undefined
function findById<T extends { id: number }>(arr: T[], id: number): T | undefined {
    return arr.find((item) => item.id === id);
}

function getLength<T extends string | unknown[]>(x: T): number{
    return x.length;
}
getLength([1,2])

// type Box: an object with one field `value` that can hold a value of ANY type,
// chosen at the place where Box is used.
const a: Box<number> = { value: 5 };
const b: Box<string> = { value: "hi" };
const c: Box<number> = { value: "hi" };   // must be a type error
type Box<T> = {value: T};

// type Pair: a tuple of two elements, with the type of each chosen where Pair is used.
const p: Pair<string, number> = ["age", 28];
const q: Pair<boolean, string> = [true, "yes"];
const r: Pair<string, number> = [1, 2];   // must be a type error
type Pair <A,B> = [A, B];

