import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
    email: string;
    name?: string;
    height?: string;
    weight?: string;
    age?: string;
    gender?: string;
    isOnboarded: boolean;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string) => Promise<void>;
    signUp: (email: string) => Promise<void>;
    signOut: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    signIn: async () => { },
    signUp: async () => { },
    signOut: async () => { },
    updateProfile: async () => { },
});

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for persisted user
        const loadUser = async () => {
            try {
                const jsonUser = await AsyncStorage.getItem('user');
                if (jsonUser) {
                    setUser(JSON.parse(jsonUser));
                }
            } catch (e) {
                console.error('Failed to load user', e);
            } finally {
                setIsLoading(false);
            }
        };
        loadUser();
    }, []);

    const signIn = async (email: string) => {
        // In a real app, verify credentials here.
        // For this demo, we simulate a successful login if the user exists or just create a session.
        // We'll assume the user is already "signed up" if they are signing in, 
        // but since we don't have a backend, we'll just create a session.
        const newUser = { email, isOnboarded: true }; // Assume onboarded if signing in directly for now, or fetch from storage

        // Try to find existing user data to keep profile
        const existingData = await AsyncStorage.getItem(`user_${email}`);
        const userData = existingData ? JSON.parse(existingData) : newUser;

        setUser(userData);
        await AsyncStorage.setItem('user', JSON.stringify(userData));
    };

    const signUp = async (email: string) => {
        const newUser = { email, isOnboarded: false };
        setUser(newUser);
        await AsyncStorage.setItem('user', JSON.stringify(newUser));
        // Also save specific user record
        await AsyncStorage.setItem(`user_${email}`, JSON.stringify(newUser));
    };

    const signOut = async () => {
        setUser(null);
        await AsyncStorage.removeItem('user');
    };

    const updateProfile = async (data: Partial<User>) => {
        if (!user) return;
        const updatedUser = { ...user, ...data };
        setUser(updatedUser);
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        await AsyncStorage.setItem(`user_${user.email}`, JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}
