
"use client";

import { createContext, useState, useEffect, ReactNode } from 'react';
import { User, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { type SignUpFormValues, type SignInFormValues } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (values: SignUpFormValues) => Promise<void>;
  signInWithEmail: (values: SignInFormValues) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({ title: "Signed in successfully!" });
    } catch (error) {
      console.error("Error signing in with Google", error);
      toast({ title: "Sign in failed", description: "Could not sign in with Google.", variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const signUpWithEmail = async (values: SignUpFormValues) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      await updateProfile(userCredential.user, { displayName: values.name });
      setUser(userCredential.user);
      toast({ title: "Account created successfully!" });
    } catch (error) {
       console.error("Error signing up", error);
       toast({ title: "Sign up failed", description: "An account with this email may already exist.", variant: 'destructive' });
    } finally {
        setLoading(false);
    }
  }

  const signInWithEmail = async (values: SignInFormValues) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast({ title: "Signed in successfully!" });
    } catch (error) {
        console.error("Error signing in", error);
        toast({ title: "Sign in failed", description: "Invalid email or password.", variant: 'destructive' });
    } finally {
        setLoading(false);
    }
  }

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      toast({ title: "Signed out." });
    } catch (error) {
      console.error("Error signing out", error);
      toast({ title: "Sign out failed", variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
