// Task: Create a Once-Only Function
// Write a function once(fn) that:

// Takes a function `fn`
// Returns a new function that:
// - Calls `fn()` only on the **first invocation**
// - Ignores or logs a message on all later calls





function once (fn: () => void): () => void {
    let runed = false; 
    
    return () => {
        if(!runed){
            fn();
            runed = true; 
        } else console.log('no output')
    }
}




// Example Usage:
const runOnce = once(() => console.log('Executed'));

runOnce(); // "Executed"
runOnce(); // no output
runOnce(); // no output
