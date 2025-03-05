// Task: Create a Counter with Private State
// Write a function createCounter() that:

// Returns an object with two methods:
// increment() — increases a private count variable by 1
// get() — returns the current value of count

// count must be private — not accessible outside



function createCounter ():{increment: () => number, get: () => number} {
    let base = 0; 
    
    const counter = {
        increment: () => base++, 
        get: () => base
    }
    
    return counter; 
}


// Example Usage:
const counter = createCounter();
const counterTwo = createCounter(); 

counter.increment(); 
counter.increment();
counter.increment();
console.log(counter.get()); 
console.log(counterTwo.get()); 

//console.log(counter.count); // undefined or inaccessible