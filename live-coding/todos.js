// 1. Load user 1, then load their todos:
//    https://jsonplaceholder.typicode.com/todos?userId=<id>
//    https://jsonplaceholder.typicode.com/users/1
//    Print: "<name> has <N> unfinished todos"  (unfinished = completed === false)
//
// todos.js, step 2
// Load user 9999 with your getTodos. This user does not exist, the server answers 404.
// fetch does NOT reject on 404, so check the response yourself and stop with an error
// when the request did not succeed.
// getTodos must not crash the program: call it so that the error is caught and
// printed as "failed: <message>".
// Both getTodos(1) and getTodos(9999) must work in the same file, one after another.

async function getTodos(id) {
    const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!userResponse.ok) {
        throw new Error(String(userResponse.status));
    }
    const user = await userResponse.json();


    const todosResponse = await fetch(`https://jsonplaceholder.typicode.com/todos?userId=${user.id}`);
    if (!todosResponse.ok) {
        throw new Error(String(todosResponse.status));
    }
    const todos = await todosResponse.json();

    const unfinishedTodos = todos.reduce((acc, currentElem) => currentElem.completed ? acc : acc + 1, 0)
    return (`${user.name} has ${unfinishedTodos} unfinished todos`);

}

async function main() {
    try {
        const firstUser = await getTodos(1);
        console.log(firstUser);
    } catch (error) {
        console.error('failed:', error.message)
    }

    try {
        const lastUser = await getTodos(9999);
        console.log(lastUser);
    } catch (error) {
        console.error('failed:', error.message)
    }

}

main();

