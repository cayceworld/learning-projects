// TASK: sequential vs parallel
// 1. Write async function sequential():
//    - console.time('seq')
//    - await getUserName(1), then 2, then 3, one after another
//    - console.timeEnd('seq')
// 2. Write async function parallel():
//    - console.time('par')
//    - start all three calls at once and wait for all with Promise.all
//    - console.timeEnd('par')
// 3. Run: await sequential(); await parallel();
//
// BEFORE RUNNING, predict: which is faster and roughly how many times?
// my prediction: ...

async function sequential(maxId) {
    console.time('seq');
    const usersArray = [];
    for (let i = 1; i <= maxId; i++) {
        usersArray.push(await getUserName(i));
    }
    console.timeEnd('seq');
    return usersArray;
}

async function parallel(maxId) {
    console.time('par');
    const usersArray = [];
    for (let i = 1; i <= maxId; i++) {
        usersArray.push(getUserName(i));
    }
    const result = await Promise.all(usersArray);
    console.timeEnd('par');
    return result;
}

async function getUserName(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const user = await response.json();
        return user.name;

    } catch (error) {
        console.log('myError:', error)
    }
}

// parallel(10).then((response) => console.log(response))
// sequential(10).then((response) => console.log(response))

async function main() {
    await getUserName(1);
    console.log(await parallel(3));
    console.log(await sequential(3));
}

main();
console.log('next line')
