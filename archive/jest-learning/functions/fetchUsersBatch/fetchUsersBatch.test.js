const fetchUsersBatch = require('./fetchUsersBatch');

test('test of fetchUsersBatch function with fulfilled results', async () => {
    const users = await fetchUsersBatch([1, 2, 3, 4]);


    for (const user of users) {
        expect(user).toEqual(expect.objectContaining({
            status: 'fulfilled',
            value: expect.objectContaining({
                id: expect.any(Number), name: expect.any(String), age: expect.any(Number)
            })
        }))

    }

})