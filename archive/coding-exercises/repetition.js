function flatten(arg) {
    if (arg.length === 0) return [];

    const result = [];

    for (const item of arg) {

        if (Array.isArray(item)) {
           result.push(...flatten(item));
        } else {
            result.push(item);
        }
    }

    return result;

}


console.log(flatten([1, [2, [3, [4]], 5]])) // [1, 2, 3, 4, 5])