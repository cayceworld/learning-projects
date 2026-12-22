// Task: Ensure the object has a `status` key of type string
// Write a function `logStatus` that:
// - Accepts an object of type T
// - T must have a key `status` of type string
// - Logs the value and returns the object


function logStatus <T extends {status: string}> (arg: T): T {
    console.log(arg.status);
    return arg; 
}

logStatus({age: 25, status: 'bussy'})