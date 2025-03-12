// Task: Loop Through Own and Inherited Properties
// 1. Create an object `base` with method baseMethod()
// 2. Create an object `child` that inherits from `base`
// 3. Add method childMethod() directly to `child`
// 4. Use a for...in loop to iterate over all enumerable properties in `child`
// 5. Inside the loop, use hasOwnProperty() to print only properties that belong to `child`
// 6. Confirm that inherited properties are also looped over but can be filtered out


const base = {
    baseMethod() {
        console.log(`Hi, I'm a base method`);
    },
    stolenMethod() {
        console.log(`this method was stolen, so you can't see it`)
    }
};

const child = Object.create(base);

child.baseMethod = function () {
    console.log(`Hi, I'm a base method of the child`);
};

for (let property in child) {
    if (typeof child[property] === 'function') {
        if (child.hasOwnProperty(property)) {
            console.log('yes, I have it!')
        } else {
            child[property]();
        }
    }


}