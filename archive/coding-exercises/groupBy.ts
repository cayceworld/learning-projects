/// <reference lib="es2015" />

function groupBy<T, K>(arr: T[], getKey: (item: T) => K): Map<K, T[]> {
    const resutl: Map<K, T[]> = new Map();

    for (const item of arr) {
        const key = getKey(item);
        const group = resutl.get(key);

        if (group) {
            group.push(item);
        } else {
            resutl.set(key, [item]);
        }
    }


    return resutl;
}

const data = [
    {type: "fruit", name: "apple"},
    {type: "fruit", name: "banana"},
    {type: "vegetable", name: "carrot"}
];

console.log(groupBy(data, item => item.type));

// Map {
//     "fruit" => [
//         { type: "fruit", name: "apple" },
//         { type: "fruit", name: "banana" }
//     ],
//         "vegetable" => [
//         { type: "vegetable", name: "carrot" }
//     ]
// }