import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';

export function useUser() {
    const { user, isAuthenticated, userName } = storeToRefs(useAuthStore());
    return { user, isAuthenticated, userName, login: useAuthStore().login, logout: useAuthStore().logout };
}
