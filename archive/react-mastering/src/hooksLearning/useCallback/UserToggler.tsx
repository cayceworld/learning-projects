// Task: Optimize User Toggle with useCallback + memo
// Write a component `UserToggler` that:

// 1. Accepts a `users` prop: an array of users with `id`, `name`, and `active` boolean.
// 2. Stores the user list in local state using `useState`.
// 3. Defines a `toggleActive` function that toggles the `active` status of a user by ID.
//    - This function must be memoized using `useCallback`.
// 4. Renders a list of `<UserItem />` components.
//    - Each `UserItem` is memoized using `React.memo`.
//    - Each `UserItem` receives user data and `toggleActive` as props.
// 5. Ensure that when toggling one user, other users do **not re-render** unnecessarily.


import React, {useCallback, useState} from "react";

interface User {
  id: number;
  name: string;
  active: boolean;
}

type UserTogglerProps = {
  users: User [];
}

type UserItemProps = {
  user: User;
  toggleActive: (id: number) => void;
}

export default function UserToggler({users}: UserTogglerProps) {
  const [usersList, setUsersList] = useState(users);

  const toggleActive = useCallback((id: number) => {
      setUsersList((prev) =>
        prev.map((user) => user.id === id ? {...user, active: !user.active} : user)
      )
    }, []
  )

  return (
    <div>
      <ul style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{usersList.map((user) => <UserItem
        user={user} toggleActive={toggleActive}/>)}</ul>
    </div>
  )
}


const UserItem = React.memo(function UserItem({user, toggleActive}: UserItemProps) {
  console.log(`Rendered: ${user.name}`);
  return (
    <li
      key={user.id} style={{
      display: 'flex',
      width: '500px',
      justifyContent: 'space-between',
      border: '1px solid black'
    }}><span>Name:{user.name}</span>
      <span>Active:<strong>{JSON.stringify(user.active)}</strong></span>
      <button onClick={() => toggleActive(user.id)}>toggle status</button>
    </li>
  )
})