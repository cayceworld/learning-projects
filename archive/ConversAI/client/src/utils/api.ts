import { User } from "../components/pages/ChatPage/ChatPage";

const baseUrl = process.env.REACT_APP_API_BASE_URL;

// Maybe use Axios later, because I was trying to test it faster

export const signIn = async (
  username: string,
  password: string
): Promise<{ user: User; accessToken: string }> => {
  const response = await fetch(`${baseUrl}/auth/sign-in`, {
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password }),
    credentials: "include"
  });

  const body = await response.json();

  if (response.status !== 200) {
    throw new Error(`${response.status} ${response.statusText}: ${body.error}`);
  }

  const { user, accessToken } = body;

  return {
    user,
    accessToken
  };
};

export const signUp = async (
  username: string,
  password: string
): Promise<{ user: User; accessToken: string }> => {
  const response = await fetch(`${baseUrl}/auth/sign-up`, {
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password }),
    credentials: "include"
  });

  const body = await response.json();

  if (response.status !== 201) {
    throw new Error(`${response.status} ${response.statusText}: ${body.error}`);
  }

  const { user, accessToken } = body;

  return {
    user,
    accessToken
  };
};

export const refreshToken = async (): Promise<{
  user: User;
  accessToken: string;
}> => {
  const response = await fetch(`${baseUrl}/auth/refresh`, {
    method: "get",
    credentials: "include"
  });

  const body = await response.json();

  if (response.status !== 200) {
    throw new Error(`${response.status} ${response.statusText}: ${body.error}`);
  }

  const { accessToken, user } = body;

  return { accessToken, user };
};

export const logout = async (): Promise<void> => {
  const response = await fetch(`${baseUrl}/auth/logout`, {
    method: "get",
    credentials: "include"
  });

  if (response.status !== 204 && response.body) {
    const body = await response.json();
    throw new Error(`${response.status} ${response.statusText}: ${body.error}`);
  }
};
