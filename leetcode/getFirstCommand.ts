// Task: Freeze and Access
// Write a function `getFirstCommand()` that:
// 1. Accepts a readonly tuple of strings like `['start', 'stop', 'pause']`
// 2. Returns the first command (index 0) from the tuple
// 3. Enforces that the input is a readonly array of exactly 3 known strings

// Example Usage:
const cmd = getFirstCommand(['start', 'stop', 'pause'] as const);
console.log(cmd); // "start"


function getFirstCommand <T extends readonly ['start', 'stop', 'pause']>( array: T):T[0]{
    return array[0]; 
}