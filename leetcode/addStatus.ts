// Task: Add Status Field
// Write a function `addStatus` that:
// - Accepts an object with any shape
// - Returns a new object with the same properties, plus a `status: "active"` field
// - The input type must be generic
// - Use `extends` to allow any object
// - Return type must include original fields + `status: "active"`
// - Use `Record` if needed

// Example Usage:
const user = addStatus({ name: "Alice", age: 30 });
console.log(user); // { name: "Alice", age: 30, status: "active" }


function addStatus<T extends Record<string, any>> (arg: T):T & {status: string} {
    arg.status = 'active'; 
    return arg; 
};

