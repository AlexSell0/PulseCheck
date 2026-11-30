import { computed, ref } from 'vue';

/**
 * Нормализованная форма ошибок с бэкенда:
 * { email: ['Поле email обязательно...'], name: [...] }
 */
export type FormErrors = Record<string, string[]>;

/**
 * Приводит любой формат ответа Laravel к единому виду.
 * Принимает и 422 с errors, и 401/419/500 с одним message.
 */
export function extractFormErrors(e: unknown): { message: string; fields: FormErrors } {
    const response = (e as any)?.response;

    if (!response) {
        return { message: 'Сервер недоступен. Попробуйте позже.', fields: {} };
    }

    const data = response.data ?? {};

    // 422: { message, errors: { field: [msgs] } }
    if (response.status === 422 && data.errors) {
        return {
            message: data.message ?? 'Проверьте правильность заполнения полей',
            fields: normalizeFields(data.errors),
        };
    }

    // остальное: строка или объект с message
    return {
        message: typeof data.message === 'string' ? data.message : 'Произошла ошибка',
        fields: {},
    };
}

/** Плоский список: { field: ['msg1', 'msg2'], x: ['msg3'] } -> ['msg1', 'msg2', 'msg3'] */
export function flattenErrors(fields: FormErrors): string[] {
    return Object.values(fields).flat();
}

/** Приводит значения к массиву строк, на случай нестандартных ответов */
function normalizeFields(errors: Record<string, unknown>): FormErrors {
    const result: FormErrors = {};
    for (const [key, value] of Object.entries(errors)) {
        if (typeof value === 'string') {
            result[key] = [value];
        } else if (Array.isArray(value)) {
            result[key] = value.map(String);
        }
    }
    return result;
}

export function useFormErrors() {
    const message = ref('');
    const fields = ref<FormErrors>({});

    function setFromException(e: unknown) {
        const parsed = extractFormErrors(e);
        message.value = parsed.message;
        fields.value = parsed.fields;
    }

    function reset() {
        message.value = '';
        fields.value = {};
    }

    // общий текст для алерта: общая ошибка + список полей
    const alertItems = computed<string[]>(() => flattenErrors(fields.value));

    // ошибки конкретного поля — для InputComponent (props.errors)
    function get(name: string): string[] {
        return fields.value[name] ?? [];
    }

    return { message, fields, alertItems, setFromException, reset, get };
}
