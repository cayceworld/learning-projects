// Task: Use .bind() to Control `this`
// Write a function sayHello that logs: "Hello, [name]"
// Create two objects with different `name` values
// Use .bind() to permanently bind sayHello to each object
// Then call the bound functions

// Example Setup:
function sayHello() {
  console.log(`Hello, ${this.name}`);
}

const user = { name: 'Vlad' };
const admin = { name: 'Anna' };

const userHello = sayHello.bind(user); 
const adminHello = sayHello.bind(admin); 

userHello();  // "Hello, Vlad"
adminHello(); // "Hello, Anna"
