// Task: Create a Score Tracker
// Write a function createScoreTracker() that:

// Internally stores a private numeric score, starting at 0
// Returns an object with methods:
// - add(points: number): adds points to the score
// - subtract(points: number): subtracts points from the score
// - getScore(): returns the current score

// The internal score must not be accessible directly


function createScoreTracker(): {
    add: (points: number) => void,
    subtract: (points: number) => void,
    getScore: () => number
} {
    let score = 0;
    return {
        add: (points) => {
            score += points
        },
        subtract: (points) => {
            score -= points
        },
        getScore: () => {
            return score
        }
    }
}


// Example Usage:
const tracker = createScoreTracker();

tracker.add(10);
tracker.subtract(3);
console.log(tracker.getScore()); // 7

//console.log(tracker.score); // undefined
