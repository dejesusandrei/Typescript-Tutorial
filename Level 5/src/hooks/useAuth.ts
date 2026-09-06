import { useCallback, useEffect, useReducer } from "react";
import { authService } from "../service/authService";
import type { AuthState, AuthAction } from '../types/AuthState'
import { getErrorMessage } from "../util/getErrorMessage";


const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};

function authReducer(
  state: AuthState,
  action: AuthAction
): AuthState {
  switch(action.type) {
    case "AUTH_START":
      return{
        ...state,
        isLoading: true,
        error: null
      };
    case "AUTH_SUCCESS":
      return {
        user: action.payload,
        isLoading: false,
        error: null,
      };

    case "AUTH_ERROR":
      return {
        user: null,
        isLoading: false,
        error: action.payload,
      };

    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
}

export function useAuth() {

  const [state, dispatch] = useReducer(
    authReducer,
    initialState
  );

  const getCurrentUser = useCallback(async () => {
    dispatch({ type: "AUTH_START" });
    
    try {
      const result = await authService.getCurrentUser();
      if(!result.success){
        dispatch({
          type: "AUTH_ERROR",
          payload: result.error.message
        });
        return;
      }

      const { data: authUser } = result;
      dispatch({
        type: "AUTH_SUCCESS",
        payload: authUser,
      });
    } catch (error) {
      dispatch({
        type: "AUTH_ERROR",
        payload: getErrorMessage(error),
      });
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    queueMicrotask(() => {
      if(isMounted) {getCurrentUser();}
    });
    return () => {
      isMounted = false;
    }
  }, [getCurrentUser]);

  return {
    ...state,
    getCurrentUser,
  };
}