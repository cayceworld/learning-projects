import React, {useContext, useState} from "react";

export type userActions = { type: 'LOGIN'; payload: { name: string, role: Role } } | { type: 'LOGOUT' };

export interface User {
  name: string,
  isLoggedIn: boolean,
  role: 'admin' | 'user'
}

interface UserContextValue {
  user: User;
  login: ({name, role}: LoginArgs) => void;
  logout: () => void;
}

//type Role = "admin" | "user";

export enum Role {
  ADMIN = "admin",
  USER = "user"
}

export interface LoginArgs {
  name: string;
  role: Role;
}

export const UserContext = React.createContext<UserContextValue>({
  user: {
    name: '',
    isLoggedIn: false,
    role: Role.USER
  },
  login: () => {
    throw new Error("Context not provided")
  },
  logout: () => {
    throw new Error("Context not provided")
  }
});


export default function UserPanel() {
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const {user, login, logout} = useContext(UserContext);


  function handleLogin() {
    if (name && role) {
      login({name, role});
      setName('');
    }

  }

  function handleRole(e: React.ChangeEvent<HTMLSelectElement>) {
    const role = e.target.value;
    if (role === Role.ADMIN || role === Role.USER) {
      setRole(role)
    } else {
      setRole(null);
      console.log('please select your role')
    }
  }

  return user.isLoggedIn
    ?
    (<div style={{position: 'absolute', right: '0', top: '0'}}>
      <p>Hello, {user.name}</p>
      <button onClick={() => logout()}>Logout</button>
    </div>)
    : (<div style={{position: 'absolute', right: '0', top: '0'}}>
      <input type="text" onChange={(e) => setName(e.target.value)} value={name}/>
      <select value={role ?? ''} onChange={(e) => handleRole(e)}>
        <option value=''>roles</option>
        <option value={Role.ADMIN}>admin</option>
        <option value={Role.USER}>user</option>
      </select>
      <button aria-disabled={!name.trim() || !role} disabled={!name.trim() || !role} onClick={handleLogin}>
        Login
      </button>
    </div>)
}
