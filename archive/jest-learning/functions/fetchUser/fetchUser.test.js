const fetchUser = require('./fetchUser');

test('fetch user with resolved promise', async () => {
    await expect(fetchUser(1)).resolves.toEqual({name: 'Vlad', age: 27})
})

test('fetch user with rejected promise', async () => {
    await expect(fetchUser(0)).rejects.toBe('User not found')
})