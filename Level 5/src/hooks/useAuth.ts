import { useCallback, useEffect, useState } from "react";
import { authService } from "../service/authService";
import type { User } from "../schema/userSchema";
import { getErrorMessage } from "../util/getErrorMessage";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentUser = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.getCurrentUser();
      if(!result.success){
        setUser(null);
        setError(result.error.message);
        return;
      }

      const { data: authUser } = result;
      setUser(authUser);
    } catch (error) {
      setUser(null);
      setError(getErrorMessage(error));
    }finally{
      setIsLoading(false);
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
    user,
    isLoading,
    error,
    getCurrentUser,
  };
}