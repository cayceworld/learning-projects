class Stack<T> {
    stack:T[] = [];

    constructor() {
    }

    push(item: T) {
        this.stack.push(item);
    }

    pop(): T | undefined {
        return this.stack.pop();
    }

    peek(): T | undefined {
        return this.stack[this.stack.length - 1];
    }

    isEmpty(): boolean {
        return this.stack.length === 0;
    }

}

// const stack = new Stack<number>();
// stack.push(1);
// stack.push(2);
// stack.peek(); // 2
// stack.pop();  // 2
// stack.pop();  // 1
// stack.isEmpty(); // true