// Task: Inspect Prototype Relationships
// Create an object `tool` with a method use()
// Create an object `hammer` that inherits from `tool`
// Then:

// 1. Confirm that tool is in hammer's prototype chain
// 2. Confirm that hammer.__proto__ === tool
// 3. Confirm that tool.isPrototypeOf(hammer) === true
// 4. Use hammer.hasOwnProperty('use') to verify inheritance


const tool = {
    use(){
        console.log('use this tool');
    }
};

const hammer = Object.create(tool); 

console.log(hammer.__proto__ === tool); 
console.log(tool.isPrototypeOf(hammer)); 
console.log(hammer.hasOwnProperty('use')); Q