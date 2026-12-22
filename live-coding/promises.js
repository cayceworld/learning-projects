const fetchA = () => Promise.resolve("A");
const fetchB = () => Promise.reject(new Error("B failed"));
const fetchC = () => Promise.resolve("C");

const settled = Promise.allSettled([fetchA(),fetchB(), fetchC()]);
const result = settled.then((result) => result.filter((item) => item.status === "fulfilled").map((item) => item.value));
console.log(result)

async function showResult(promise){
    const result = await promise;
    return result.filter((item) => item.status === "fulfilled").map((item) => item.value)
}
// showResult(settled).then((result)=> console.log(result));