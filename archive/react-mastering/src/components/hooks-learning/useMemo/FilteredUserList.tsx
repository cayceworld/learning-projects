import React from "react";
// Task: Filter and sort users
// Write a component that:
// 1. Takes a list of users (objects with `id`, `name`, `age`)
// 2. Allows user to type a minimum age in an input
// 3. Filters and alphabetically sorts users who are older than or equal to that age
// 4. Memoizes the filtered and sorted result using `useMemo`

import { useMemo, useState } from "react";

// Example usage:
// const users = [
//   { id: 1, name: "Alice", age: 32 },
//   { id: 2, name: "Bob", age: 25 },
//   { id: 3, name: "Carol", age: 40 }
// ];

interface UserType {
  id: number;
  name: string;
  age: number;
}

type Users = {
  users: UserType[];
};

export default function FilteredUserList({ users }: Users) {
  const [minAge, setMinAge] = useState<number>(0);

  console.log("rerender");

  const result = useMemo(() => {
    console.log("memo");
    return users
      .filter((user) => user.age >= minAge)
      .sort((a, b) => b.age - a.age);
  }, [minAge, users]);

  return (
    <>
      <label htmlFor="minAge"> Type min age here: </label>
      <input
        id="minAge"
        value={minAge}
        onChange={(e) => setMinAge(Number(e.target.value))}
        type="number"
      />
      <ul>
        {result.map((user) => (
          <li key={user.id}>
            Name: {user.name}, Age: {user.age}
          </li>
        ))}
      </ul>
    </>
  );
}
