const users = [
    {id: 1, name: 'Alice', age: 25},
    {id: 2, name: 'Bob', age: 30},
    {id: 3, name: 'Charlie', age: 22},
    {id: 4, name: 'Diana', age: 28},
];


async function fetchUsersBatch(ids) {
    const map = new Map;
    const data = [];

    for (const user of users) {
        map.set(user.id, user);
    }

    for (const id of ids) {
        data.push(new Promise((res, rej) => {
            if (map.get(id)) {
                res(map.get(id))
            } else {
                rej(`User with id: '${id}' not found.`)
            }
        }))
    }

    return Promise.allSettled(data)
}

module.exports = fetchUsersBatch;