// this.js, fix listFunction
const team = {
    name: "Frontend",
    members: ["Ann", "Bob"],
    listFunction() {
        this.members.forEach(function (m) {
            console.log(this.name, m);
        }.bind(team));
    },
    listBind() {
        this.members.forEach(function (m) {
            console.log(this.name, m);
        }.bind(team));
    },
    listThisArg() {
        this.members.forEach(function (m) {
            console.log(this.name, m);
        }, this)
    }
};


team.listBind();
team.listThisArg();


// Goal: team.listFunction() must print "Frontend Ann" and "Frontend Bob".
// Keep the `function` keyword for the callback (do NOT turn it into an arrow).
// Fix it in two different ways:
//   1) with .bind
//   2) with the second argument of forEach
// Check the docs on MDN for both and write each as a separate method:
// listBind() and listThisArg().


