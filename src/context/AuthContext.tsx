import React, { createContext, useContext, useEffect, useState } from 'react';
import type { UserProfile } from '../types';
import { auth, googleProvider, isFirebaseConfigured } from '../config/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut as firebaseSignOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isFirebaseActive: boolean;
  loginWithEmail: (e: string, p: string) => Promise<void>;
  registerWithEmail: (e: string, p: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || 'Pro User',
            photoURL: firebaseUser.photoURL || null,
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // If Firebase environment credentials are not present yet, check localStorage session fallback
      const saved = localStorage.getItem('expense_tracker_user_session');
      if (saved) {
        setUser(JSON.parse(saved));
      }
      setLoading(false);
    }
  }, []);

  const loginWithEmail = async (email: string, pass: string) => {
    if (isFirebaseConfigured && auth) {
      await signInWithEmailAndPassword(auth, email, pass);
    } else {
      // Session fallback
      const mockUser: UserProfile = {
        uid: 'user_' + Date.now(),
        email,
        displayName: email.split('@')[0],
        photoURL: null,
      };
      setUser(mockUser);
      localStorage.setItem('expense_tracker_user_session', JSON.stringify(mockUser));
    }
  };

  const registerWithEmail = async (email: string, pass: string, displayName: string) => {
    if (isFirebaseConfigured && auth) {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      if (res.user) {
        await updateProfile(res.user, { displayName });
        setUser({
          uid: res.user.uid,
          email: res.user.email,
          displayName,
          photoURL: null,
        });
      }
    } else {
      const mockUser: UserProfile = {
        uid: 'user_' + Date.now(),
        email,
        displayName: displayName || email.split('@')[0],
        photoURL: null,
      };
      setUser(mockUser);
      localStorage.setItem('expense_tracker_user_session', JSON.stringify(mockUser));
    }
  };

  const loginWithGoogle = async () => {
    if (isFirebaseConfigured && auth) {
      await signInWithPopup(auth, googleProvider);
    } else {
      const mockUser: UserProfile = {
        uid: 'user_google_' + Date.now(),
        email: 'alex.morgan@fintech.pro',
        displayName: 'Alex Morgan',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      };
      setUser(mockUser);
      localStorage.setItem('expense_tracker_user_session', JSON.stringify(mockUser));
    }
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    localStorage.removeItem('expense_tracker_user_session');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isFirebaseActive: isFirebaseConfigured,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
