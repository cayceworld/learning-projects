const getUser = require('./getUser');

test('test with deep equality', ()=> {
    expect(getUser()).toEqual({name: 'Alice', age: 25})
})

test('test strict equality', () => {
    expect(getUser()).toBe({name: 'Alice', age: 25})
})