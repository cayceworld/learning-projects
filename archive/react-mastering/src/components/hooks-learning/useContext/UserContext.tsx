import React, {useContext, useState} from "react";

export type userActions =
  { type: 'UPDATE_ROLE', payload: { role: Role } } |
  { type: 'LOGIN'; payload: { name: string, role: Role } } |
  { type: 'LOGOUT' };


export interface User {
  name: string,
  isLoggedIn: boolean,
  role: Role
}

interface UserContextValue {
  user: User;
  updateRole: (role: Role) => void;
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
  updateRole: () => {
    throw new Error("Context not provided")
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
  const {user, login, logout, updateRole} = useContext(UserContext);


  function handleLogin() {
    if (name && role) {
      login({name, role});
      setName('');
    }

  }

  function handleRoleSelect(e: React.ChangeEvent<HTMLSelectElement>) {
    const role = e.target.value;
    if (role === Role.ADMIN || role === Role.USER) {
      setRole(role)
    } else {
      setRole(null);
      console.log('please select your role')
    }
  }

  function handleRoleUpdate() {
    if (role) updateRole(role)
  }

  return user.isLoggedIn
    ?
    (<div style={{position: 'absolute', right: '0', top: '0'}}>
      <div>
        <p>Hello, {user.name}</p>
        <button onClick={() => logout()}>Logout</button>
      </div>
      <div><SelectRole role={role} handleRole={handleRoleSelect}/>
        <button onClick={handleRoleUpdate} disabled={!role}>Change the Role
        </button>
      </div>
    </div>)
    : (<div style={{position: 'absolute', right: '0', top: '0'}}>
      <input type="text" onChange={(e) => setName(e.target.value)} value={name}/>
      <SelectRole role={role} handleRole={handleRoleSelect}/>
      <button aria-disabled={!name.trim() || !role} disabled={!name.trim() || !role} onClick={handleLogin}>
        Login
      </button>
    </div>)
}

type SelectRoleProps = {
  role: Role | null,
  handleRole: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

function SelectRole({role, handleRole}: SelectRoleProps) {

  return (
    <select aria-label='Select user Role' value={role ?? ''} onChange={(e) => handleRole(e)}>
      <option value=''>roles</option>
      <option value={Role.ADMIN}>admin</option>
      <option value={Role.USER}>user</option>
    </select>
  )
}