// Task: Type Checker
// Create a type `IsArray<T>` that results in `true` if `T` is an array type, otherwise `false`.

type IsArray<T> = T extends any[] ? true : false;  // your implementation here

// Test Cases:
type A = IsArray<string[]>; // expected: true
type B = IsArray<number>;   // expected: false


type Handler<T> = IsArray<T> extends true 
  ? (items: T) => void 
  : (item: T) => void;


const animals  = ['dog', 'cat', 'bird']; 

const payouts = [243, 12, 45];


const handleStrings: Handler<string[]> = (items) => console.log(items.join(', '));
const handleOneNumber: Handler<number> = (item) => console.log(item);

handleStrings(animals); 
handleOneNumber(25);
//handleStrings(payouts); 

