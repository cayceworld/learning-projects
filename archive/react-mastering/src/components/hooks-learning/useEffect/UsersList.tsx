import React, {useContext} from "react";
// Task: Data Fetching with useEffect
// Build a component that:
// - Fetches a list of users from `https://jsonplaceholder.typicode.com/users`
// - Shows "Loading..." while fetching
// - Then renders a list of user names

import { useEffect, useState } from "react";
import {ThemeContext} from "../useContext/ThemeContext";

// Notes:
// - Use useState to store users
// - Use useEffect to fetch on mount
// - Optional: handle fetch error gracefully

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export default function UsersList() {
  const [users, setUsers] = useState<User[] | undefined>();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data: User[] = await response.json();
        setUsers(data);
      } catch (error) {
        alert(error);
      }
    }
    fetchData();
  }, []);

  return users ? (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  ) : (
    <div>Loading </div>
  );
}
