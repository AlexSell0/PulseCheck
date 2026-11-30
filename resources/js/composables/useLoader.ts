import { ref } from 'vue';

// модульное состояние = синглтон на всё приложение
const isLoading = ref(false);
const message = ref('');

export function useLoader() {
    /**
     * Оборачивает асинхронную операцию полноэкранным лоадером.
     * Ошибки не глотает — пробрасываются вызывающему коду.
     */
    async function withLoader<T>(fn: () => Promise<T>, text?: string): Promise<T> {
        message.value = text ?? '';
        isLoading.value = true;
        try {
            return await fn();
        } finally {
            isLoading.value = false;
        }
    }

    return { isLoading, message, withLoader };
}
