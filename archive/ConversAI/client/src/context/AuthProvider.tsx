import React, { ReactNode, createContext, useState } from "react";
import { User } from "../components/pages/ChatPage/ChatPage";

type AuthData = {
  user: User | null;
  accessToken: string;
};

interface AuthContextType {
  auth: AuthData;
  setAuth: React.Dispatch<React.SetStateAction<AuthData>>;
}

const AuthContext = createContext<AuthContextType>({
  auth: {
    user: null,
    accessToken: ""
  },
  setAuth: () => {}
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [auth, setAuth] = useState<AuthData>({
    user: null,
    accessToken: ""
  });

  const contextValue: AuthContextType = {
    auth,
    setAuth
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthContext;
