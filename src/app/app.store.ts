import { create } from 'zustand'
import { persist } from 'zustand/middleware'
type UserData = {
    created_At: string,
    email: string,
    id: string,
    role: 'ADMIN' | 'DOCTOR' | 'PATIENT',
    status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE'
}

interface AuthState {
    user: UserData | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    setLogin: (userData: UserData, token: string) => void;
    setLogout: () => void;
}

export const useStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            isAuthenticated: false,

            setLogin: (userData, token) => set({
                user: userData,
                accessToken: token,
                isAuthenticated: true
            }),
            setLogout: () => set({
                user: null,
                accessToken: null,
                isAuthenticated: false
            }),
        }),
        {
            name: 'auth-storage',
        }
    )
)