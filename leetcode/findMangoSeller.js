// your code goes here

const graph = {};

graph.you = ["alice", "bob", "claire"];
graph.bob = ["anuj", " peggy"];
graph.alice = ["peggy"];
graph.claire = ["thom", "jonny"];
graph.anuj = [];
graph.peggy = [];
graph.thom = [];
graph.jonny = [];


function findMangoSeller(graph) {
    const searchQueue = [];

    searchQueue.push(graph.you);

    while (searchQueue.length > 0) {


        for (let group of searchQueue) {

            for (let person of group) {

                if (typeof (person) !== 'string') return 'type error'

                if (person[person.length - 1] === 'm') {
                    return person;
                } else {
                    searchQueue.pop();
                    searchQueue.push(graph[person])
                }

            }
        }

    }


}

console.log(findMangoSeller(graph)); 