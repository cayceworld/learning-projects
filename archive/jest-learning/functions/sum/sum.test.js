const sum = require('./sum');

test('sum of 0 and 1 equal to 1', () => {
    expect(sum(0, 1)).toBe(1);
})

test('sum of 4 and 5 equal to 9', () => {
    expect(sum(4, 5)).toBe(9);
})

test('sum of 10 and 11 equal to 21', () => {
    expect(sum(10, 11)).toBe(21);
})