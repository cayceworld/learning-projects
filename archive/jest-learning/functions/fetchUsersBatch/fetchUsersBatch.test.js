const fetchUsersBatch = require('./fetchUsersBatch');

// Verify that existing user IDs return fulfilled result with propper structure
test('fetchUsersBatch returns fulfilled result for existing IDs', async () => {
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

// Verify that missing user IDs return rejected result with error message
test('fetchUsersBatch returns rejected result for missing IDs', async () => {
    const users = await fetchUsersBatch([6, 8, 9]);

    for (const user of users) {
        expect(user).toEqual({
            reason: expect.any(String),
            status: 'rejected'
        })
    }
})