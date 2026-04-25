import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../api/types';
import type { RegisterProfile, RegisterResult, ResendCodeResult, ResetPasswordStartResult } from '../api/auth';
import { MOCK_USER } from '../mock/mockData';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<User>;
    register: (email: string, password: string, profile?: RegisterProfile) => Promise<RegisterResult>;
    confirmRegistration: (email: string, confirmationCode: string) => Promise<void>;
    forgotPassword: (email: string) => Promise<ResetPasswordStartResult>;
    confirmForgotPassword: (email: string, confirmationCode: string, newPassword: string) => Promise<void>;
    resendConfirmationCode: (email: string) => Promise<ResendCodeResult>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const login = async (_email: string, _password: string): Promise<User> => {
        return MOCK_USER;
    };

    const register = async (
        _email: string,
        _password: string,
        _profile?: RegisterProfile,
    ): Promise<RegisterResult> => {
        return {
            isComplete: false,
            nextStep: 'CONFIRM_SIGN_UP',
            codeDeliveryDestination: 'mock@agentmaple.ca',
            codeDeliveryMedium: 'EMAIL',
        };
    };

    const confirmRegistration = async (_email: string, _confirmationCode: string): Promise<void> => {
    };

    const forgotPassword = async (_email: string): Promise<ResetPasswordStartResult> => {
        return {
            nextStep: 'CONFIRM_RESET_PASSWORD_WITH_CODE',
            codeDeliveryDestination: 'mock@agentmaple.ca',
            codeDeliveryMedium: 'EMAIL',
        };
    };

    const confirmForgotPassword = async (
        _email: string,
        _confirmationCode: string,
        _newPassword: string,
    ): Promise<void> => {
    };

    const resendConfirmationCode = async (_email: string): Promise<ResendCodeResult> => {
        return {
            codeDeliveryDestination: 'mock@agentmaple.ca',
            codeDeliveryMedium: 'EMAIL',
        };
    };

    const logout = async (): Promise<void> => {
    };

    return (
        <AuthContext.Provider
            value={{
                user: MOCK_USER,
                loading: false,
                login,
                register,
                confirmRegistration,
                forgotPassword,
                resendConfirmationCode,
                confirmForgotPassword,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
