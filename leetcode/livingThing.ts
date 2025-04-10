// Task: Build and Traverse a 3-Level Prototype Chain
// 1. Create an object `livingThing` with a method exist()
// 2. Create an object `animal` that inherits from `livingThing`
// 3. Create an object `cat` that inherits from `animal`
// 4. Call cat.exist() — confirm it works via the chain
// 5. Confirm cat.hasOwnProperty('exist') is false
// 6. Confirm animal.hasOwnProperty('exist') is false
// 7. Confirm livingThing.hasOwnProperty('exist') is true


const livingThing = {
    exist(){
        console.log(`hi, i'm exist`);
    }
};

const animal = Object.create(livingThing); 

const cat = Object.create(animal); 

cat.exist(); 

console.log(cat.hasOwnProperty('exist')); 

console.log(animal.hasOwnProperty('exist')); 

console.log(livingThing.hasOwnProperty('exist')); 

delete cat.exist; 
cat.exist(); 

delete livingThing.exist; 
cat.exist(); 