const fetchUsersBatchTest = require('./fetchUsersBatch');

test('test of fetchUsersBatch function', async () => {
    await expect(fetchUsersBatchTest([1, 2, 3, 4])).resolves.toEqual([
        {status: 'fulfilled', value: {id: 1, name: 'Alice', age: 25}},
        {status: 'fulfilled', value: {id: 2, name: 'Bob', age: 30}},
        {status: 'fulfilled', value: {id: 3, name: 'Charlie', age: 22}},
        {status: 'fulfilled', value: {id: 4, name: 'Diana', age: 28}},]);
})