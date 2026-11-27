import { createI18n } from "vue-i18n";
import ru from "@/locales/ru.json";
import en from "@/locales/en.json";

const i18n = createI18n({
    legacy: false, // Composition API: $t работает через useI18n()
    locale: "ru", // стартовая локаль
    fallbackLocale: "ru", // если ключа нет в текущей — берём отсюда
    messages: { ru, en },
});

export default i18n;

export const t = i18n.global.t
