const fetchUsersBatchTest = require('./fetchUsersBatch');

test('test of fetchUsersBatch function', async () => {
    await expect(fetchUsersBatchTest([1, 2, 3, 4])).resolves.toEqual(expect.arrayContaining(
        [expect.objectContaining(
            {
                status: 'fulfilled',
                value: expect.objectContaining(
                    {id: expect.any(Number), name: expect.any(String), age: expect.any(Number)})
            })]))
})