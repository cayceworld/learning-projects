// Task: Filter with useCallback
// Write a function component `NameFilter` that:

// 1. Uses `useState` to store a list of names and a search term.
// 2. Uses `useCallback` to memoize a `handleSearch` function that updates the search term.
// 3. Filters names to only those that include the search term (case-insensitive).
// 4. Renders an input for the search term and a list of filtered names.

import React, {useCallback, useState} from 'react';

type User = {
  id: number,
  name: string,
  role: string
}

type Users = { users: User [] };


export default function NameFilter({users}: Users) {
  const [filteredList, setFilteredList] = useState<User[] | null>(null);
  const [term, setTerm] = useState('');
  const [message, setMessage] = useState('Start your search');

  const handleSearch = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const filteredItems = users.filter((item) => item.name.toLowerCase() === term.trim().toLowerCase());
    setFilteredList((filteredItems));
    if (filteredItems !== null && filteredItems.length > 0) {
      setMessage('');
    } else {
      setMessage(`User with name '${term}' not found`);
    }
  }, [term, users])

  return (
    <form onSubmit={handleSearch}>
      <input type="text" onChange={(e) => setTerm(e.target.value)}/>
      <button type='submit' disabled={term.trim() === ''}>search</button>
      {filteredList !== null && filteredList.length > 0
        ? (<ul>
          {filteredList.map((item) => <li key={item.id}>Name:{item.name}, Role:{item.role}</li>)}
        </ul>)
        : <p>{message}</p>
      }
    </form>
  )
}