import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export function useAuth() {
  const { authData, setAuthData } = useContext(AuthContext);
  return {
    isAuthenticated: !!authData,
    authData,
    setAuthData
  };
}
