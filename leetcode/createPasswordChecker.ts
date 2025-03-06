// Task: Create a Secure Password Checker
// Write a function createPasswordChecker(password: string) that:

// Returns a new function that:
// - Takes a string and compares it to the original password
// - Returns true if the input matches, false otherwise

// The original password must remain private and inaccessible from outside

// Example Usage:


function createPasswordChecker(password: string): (passwordToCheck: string) => boolean {
    return (passwordToCheck:string) => password === passwordToCheck; 
};





const checkPassword = createPasswordChecker('secret');

console.log(checkPassword('guess')); // false
console.log(checkPassword('secret')); // true
console.log(checkPassword('another')); // false
