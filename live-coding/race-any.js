// race-any.js
const wait = (ms, value, fail = false) =>
    new Promise((resolve, reject) =>
        setTimeout(() => (fail ? reject(new Error(value)) : resolve(value)), ms)
    );

// First, WITHOUT running: write in a comment what each line prints.
// a) await Promise.race([wait(300, "A"), wait(100, "B", true), wait(200, "C")])
// b) await Promise.any([wait(300, "A"), wait(100, "B", true), wait(200, "C")])
// c) await Promise.any([wait(100, "X", true), wait(200, "Y", true)])
//    (wrap c in try/catch and print err.constructor.name)

// Then run it with `node race-any.js` and compare with your predictions.