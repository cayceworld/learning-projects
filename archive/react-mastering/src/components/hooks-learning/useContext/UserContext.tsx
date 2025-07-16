import React, {useContext, useState} from "react";


export interface User {
  name: string,
  isLoggedIn: boolean
}

interface UserContextValue {
  user: User;
  login: (name: string) => void;
  logout: () => void;
}

export const UserContext = React.createContext<UserContextValue>({
  user: {
    name: '',
    isLoggedIn: false
  },
  login: (name) => {
  },
  logout: () => {
  }
});


export default function UserPanel() {
  const [name, setName] = useState('');
  const {user, login, logout} = useContext(UserContext);


  function handleLogin() {
    login(name);
    setName('');
  }

  return user.isLoggedIn
    ?
    (<div style={{position:'absolute', right:'0', top:'0'}}>
      <p>Hello, {user.name}</p>
      <button onClick={() => logout()}>Logout</button>
    </div>)
    : (<div style={{position:'absolute', right:'0', top:'0'}}>
      <input type="text" onChange={(e) => setName(e.target.value)} value={name}/>
      <button disabled={!name.trim()} onClick={handleLogin}>
        Login
      </button>
    </div>)
}
