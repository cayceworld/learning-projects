function isValid(quotesString) {
    if (quotesString.length % 2 !== 0) return false;

    const stack = [];

    const quotesArray = quotesString.split("");

    for (const element of quotesArray) {
        if (element === "(" || element === "{" || element === "[") {
            stack.push(element);
        } else if (element === ")" || element === "}" || element === "]") {

            if (stack[stack.length - 1] === "(" && element === ")") {
                stack.pop();
            } else if (stack[stack.length - 1] === "{" && element === "}") {
                stack.pop();
            } else if (stack[stack.length - 1] === "[" && element === "]") {
                stack.pop();
            }
        }
    }

    return stack.length === 0;

}


console.log(isValid('()'));     // true
console.log(isValid('()[]{}')); // true
console.log(isValid('(]'));    // false
console.log(isValid('([)]'));   // false
console.log(isValid('{[()]}'));    // true