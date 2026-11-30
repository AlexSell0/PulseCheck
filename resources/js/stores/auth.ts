import { ref, computed } from 'vue';

interface User {
    name: string;
    email: string;
    status: string;
}

interface Credentials {
    email: string;
    password: string;
}

// Состояние живёт на уровне модуля — общее для всего приложения
const user = ref<User | null>({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    status: 'Демо-аккаунт',
});

export function useAuthStore() {
    const isAuthenticated = computed(() => user.value !== null);
    const userName = computed(() => user.value?.name ?? '');

    async function login(credentials: Credentials) {
        console.log('login:', credentials);
    }

    function logout() {
        user.value = null;
    }

    return { user, isAuthenticated, userName, login, logout };
}
