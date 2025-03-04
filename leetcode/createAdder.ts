// Takes a base number

// Returns a new function that takes another number x

// That inner function returns base + x






function createAdder (base: number): (x:number) => number {

    return function inner (x:number) {
        return base + x; 
    }
}

const addFive = createAdder(5);
console.log(addFive(10)); // 15
console.log(addFive(3));  // 8