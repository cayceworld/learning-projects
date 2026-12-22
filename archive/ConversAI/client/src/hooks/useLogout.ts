import { logout } from "../utils/api";
import useAuth from "./useAuth";

const useLogout = () => {
  const { setAuth } = useAuth();

  return async () => {
    setAuth({
      user: null,
      accessToken: ""
    });

    await logout();
  };
};

export default useLogout;
