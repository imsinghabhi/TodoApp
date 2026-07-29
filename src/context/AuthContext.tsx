import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { UserProfile } from '../types/auth.types';
import { firebaseAuthService } from '../services/firebaseAuthService';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  logIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string, displayName?: string) => Promise<void>;
  logOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Listen to Firebase Auth state updates
    const unsubscribe = firebaseAuthService.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logIn = async (email: string, pass: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const loggedUser = await firebaseAuthService.logIn(email, pass);
      setUser(loggedUser);
    } catch (err: any) {
      let friendlyError = 'Login failed. Please check your credentials.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        friendlyError = 'No user found with this email or password.';
      } else if (err.code === 'auth/wrong-password') {
        friendlyError = 'Incorrect password. Please try again.';
      } else if (err.code === 'auth/invalid-email') {
        friendlyError = 'Invalid email address format.';
      } else if (err.message) {
        friendlyError = err.message;
      }
      setError(friendlyError);
      throw new Error(friendlyError);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, pass: string, displayName?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const newUser = await firebaseAuthService.signUp(email, pass, displayName);
      setUser(newUser);
    } catch (err: any) {
      let friendlyError = 'Sign up failed. Please try again.';
      if (err.code === 'auth/email-already-in-use') {
        friendlyError = 'An account with this email already exists.';
      } else if (err.code === 'auth/weak-password') {
        friendlyError = 'Password is too weak. Please use at least 6 characters.';
      } else if (err.code === 'auth/invalid-email') {
        friendlyError = 'Invalid email address format.';
      } else if (err.message) {
        friendlyError = err.message;
      }
      setError(friendlyError);
      throw new Error(friendlyError);
    } finally {
      setIsLoading(false);
    }
  };

  const logOut = async () => {
    setIsLoading(true);
    try {
      await firebaseAuthService.logOut();
      setUser(null);
    } catch (err: any) {
      console.error('Error logging out:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        logIn,
        signUp,
        logOut,
        clearError,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
