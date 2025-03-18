// Task: MyPick
// Create your own version of Pick<T, K>

// Requirements:
// - T is an object type
// - K is a subset of T's keys

// Example:
type User = { id: number; name: string; age: number };
type MyPick<T, K extends keyof T> = {
    [P in K]: T[P]; 
};  
type A = MyPick<User, 'id' | 'name'>;
// Result: { id: number; name: string }

const A:A = {id: 21, name: 'Sara'} 


