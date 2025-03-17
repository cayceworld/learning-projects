// Task: MyPartial
// Write a type `MyPartial<T>` that makes all properties in T optional

// Requirements:
// - Use mapped types
// - Use the `?` modifier to make properties optional

// Example Usage:
type User = { id: number; name: string };


type MyPartial<T> = {
    [P in keyof T]?: T[P]
}

type A = MyPartial<User>;
// Result: { id?: number; name?: string }

const A:A = { id: 21} 