import { refreshToken } from "../utils/api";
import useAuth from "./useAuth";

const useRefreshToken = () => {
  const { setAuth } = useAuth();
  const refresh = async () => {
    const { accessToken, user } = await refreshToken();

    setAuth({
      accessToken,
      user
    });

    return accessToken;
  };

  return refresh;
};

export default useRefreshToken;
