// Task: Prove Mastery of this Binding Methods
// 1. Write a function introduce(role) that logs: "Hi, I am [this.name], a [role]"
// 2. Create an object person with a name property
// 3. Use .call() to call the function with "Developer"
// 4. Use .apply() to do the same
// 5. Use .bind() to create a new function bound to person, then call it with "Developer"
// 6. Confirm that this.name is resolved correctly in all 3 cases


function introduce(role: string): void {
    console.log(`Hi, I am ${this.name}, a ${role}`);
};

const person = {
    name: 'Cayce'
};

introduce.call(person, 'Developer'); 
introduce.apply(person, ['Developer']);

const newPerson = introduce.bind(person);

newPerson('Developer'); 