import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import api from '@/plugins/axios';
import { useRoute, useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
    const router = useRouter();
    const route = useRoute();

    const user = ref<{ id: number; name: string; email: string } | null>(null);
    const isReady = ref(false);          // прошла ли первичная проверка сессии
    const isAuthenticated = computed(() => user.value !== null);
    const userName = computed(() => user.value?.name ?? '');

    async function login(email: string, password: string) {
        await api.get('/sanctum/csrf-cookie');   // 1. CSRF-кука — обязательно перед login
        await api.post('/login', { email, password }); // 2. вход
        user.value = (await api.get('/user')).data;    // 3. профиль
    }

    async function register(name: string, email: string, password: string) {
        await api.get('/sanctum/csrf-cookie');
        await api.post('/register', {
            name,
            email,
            password,
        });
        user.value = (await api.get('/user')).data;
    }

    async function logout() {
        try {
            await api.post('/logout');
        } finally {
            user.value = null;
            router.push((route.query.redirect as string) ?? { name: 'login' });
        }
    }

    async function fetchUser() {
        try {
            user.value = (await api.get('/user')).data;
        } catch {
            user.value = null;
        } finally {
            isReady.value = true;
        }
    }

    return { user, isReady, isAuthenticated, userName, login, register, logout, fetchUser };
});
