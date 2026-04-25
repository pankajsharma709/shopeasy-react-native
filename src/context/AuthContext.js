import { createContext, useEffect, useReducer } from "react";
import { postRequest } from "../services/apiMethods";
import { getToken, removeToken, saveToken } from "../utils/storage";

export const AuthContext = createContext();

const initialState = {
  token: null,
  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case "RESTORE_SESSION":
      return {
        ...state,
        token: action.payload,
        loading: false,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        token: action.payload,
        loading: false,
      };
    case "LOGOUT":
      return {
        ...state,
        token: null,
        loading: false,
      };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await getToken();
        dispatch({ type: "RESTORE_SESSION", payload: token });
      } catch {
        dispatch({ type: "RESTORE_SESSION", payload: null });
      }
    };

    restoreSession();
  }, []);

  const login = async (username, password) => {
    const response = await postRequest("/auth/login", {
      username: username.trim(),
      password: password.trim(),
    });

    if (response?.accessToken) {
      await saveToken(response.accessToken);
      dispatch({ type: "LOGIN_SUCCESS", payload: response.accessToken });
    }
  };

  const logout = async () => {
    await removeToken();
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider
      value={{
        token: state.token,
        loading: state.loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
