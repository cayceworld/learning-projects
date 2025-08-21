const fetchUsersBatch = require('./fetchUsersBatch');

test('test of fetchUsersBatch function with fulfilled results', async () => {
    const users = await fetchUsersBatch([1, 2, 3, 4]);

    for (const user of users) {
        expect(user).toEqual(expect.objectContaining({
            status: 'fulfilled',
            value: expect.objectContaining({
                id: expect.any(Number),
                name: expect.any(String),
                age: expect.any(Number)
            })
        }))

    }
})

test('test of fetchUsersBatch fn with rejected results', async () => {
    const users = await fetchUsersBatch([6, 8, 9]);

    for (const user of users) {
        expect(user).toEqual({
            reason: expect.any(String),
            status: 'rejected'
        })
    }
})