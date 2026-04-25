/**
 * Drop-in replacement for AuthProvider when VITE_MOCK_MODE=true.
 * Immediately resolves to MOCK_USER — no Cognito, no network.
 */
import React, { createContext, useContext } from 'react';
import type { User } from '../api/types';
import { MOCK_USER } from './mockData';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<User>;
    register: (...args: unknown[]) => Promise<unknown>;
    confirmRegistration: (email: string, confirmationCode: string) => Promise<void>;
    forgotPassword: (email: string) => Promise<unknown>;
    confirmForgotPassword: (email: string, confirmationCode: string, newPassword: string) => Promise<void>;
    resendConfirmationCode: (email: string) => Promise<unknown>;
    logout: () => Promise<void>;
}

const MockAuthContext = createContext<AuthContextType | undefined>(undefined);

export function MockAuthProvider({ children }: { children: React.ReactNode }) {
    const noop = async () => {};

    const value: AuthContextType = {
        user: MOCK_USER,
        loading: false,
        login: async () => MOCK_USER,
        register: noop,
        confirmRegistration: noop,
        forgotPassword: noop,
        confirmForgotPassword: noop,
        resendConfirmationCode: noop,
        logout: noop,
    };

    return (
        <MockAuthContext.Provider value={value}>
            {children}
        </MockAuthContext.Provider>
    );
}

// Re-export useAuth so components that call `useAuth()` still work in mock mode.
// The real AuthContext in AuthContext.tsx is separate — this mirrors its shape.
export function useMockAuth() {
    const ctx = useContext(MockAuthContext);
    if (!ctx) throw new Error('useMockAuth must be inside MockAuthProvider');
    return ctx;
}
