import { useAuthStore } from '@/stores/auth';

export function useUser() {
    const { userName, isAuthenticated, login, logout } = useAuthStore();
    return { userName, isAuthenticated, login, logout };
}
