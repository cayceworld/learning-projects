/// <reference lib="es2015" />


function fetchData(id: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`data-${id}`);
        }, 100);
    });
}

async function fetchSequential(ids: number[]): Promise<string[]> {
    const result: string[] = [];

    for (const id of ids) {
        const res = await fetchData(id);
        result.push(res);
    }

    return result;
}

async function fetchParallel(ids: number[]): Promise<string[]> {
    return Promise.all(ids.map(id => fetchData(id)));
}


fetchSequential([2, 5, 23, 3]).then((res) => console.log(res));
fetchParallel([23, 54, 1, 2, 4, 5, 6])
    .then((res) => console.log(res))
    .catch((rej) => console.log(rej))
