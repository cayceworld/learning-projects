function fetchData(): Promise<string> {
    return new Promise<string>((res, rej) => {
        if (Math.random() > 0.5) {
            res('succeeds');
        } else rej('failed');
    })
}


function delay(time: number): Promise<void> {
    return new Promise((res) => setTimeout(() => res(), time))
}

function fetchWithRetry(fn: () => Promise<string>, retries: number): Promise<string> {

    if (retries === 0) return Promise.reject('All tries failed');


    return fn()
        .then((response) => {
            console.log({response});
            return response;
        })
        .catch((error) => {
            console.log({error})
            return delay(2000)
                .then(() => {
                    return fetchWithRetry(fetchData, retries - 1)
                })
        })

}

fetchWithRetry(fetchData, 5);