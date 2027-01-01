import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";

const cookies = new Cookies();
const TOKEN_KEY = "token";
const USER_KEY = "user";
const FIVE_HOURS = 5 * 60 * 60 * 1000;

export const saveToken = (token) => {
  let expires;

  try {
    const { exp } = jwtDecode(token);
    expires = exp ? new Date(exp * 1000) : new Date(Date.now() + FIVE_HOURS);
  } catch (error) {
    console.log("could not decode token expiry", error);
    expires = new Date(Date.now() + FIVE_HOURS);
  }

  cookies.set(TOKEN_KEY, token, { expires, path: "/", sameSite: "lax" });
};

export const saveSession = ({ firstname, lastname, email }) => {
  try {
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({ firstname, lastname, email }),
    );
  } catch (error) {
    console.log("could not persist session", error);
  }
};

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch (error) {
    console.log("could not read session", error);
    return null;
  }
};

export const clearSession = () => {
  cookies.remove(TOKEN_KEY, { path: "/" });

  try {
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.log("could not clear session", error);
  }
};
