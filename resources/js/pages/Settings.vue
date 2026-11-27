<script setup lang="ts">
import {t} from "@/plugins/i18n";
import AppLayout from "@/layouts/AppLayout.vue";
</script>

<template>
    <AppLayout :title="t('nav.settings')">
        <div class="mb-6"><h2 class="text-2xl font-bold">Настройки</h2>
            <p class="mt-1 text-sm text-slate-500">Управляйте профилем и настройками уведомлений.</p></div>
        <div class="max-w-4xl space-y-5">
            <section class="rounded-2xl border bg-white p-6"><h3 class="font-bold">Информация профиля</h3>
                <form class="mt-5 grid gap-4 sm:grid-cols-2"
                      onsubmit="event.preventDefault();toast('Сохранено (только демо)')">
                    <div><label class="mb-1 block text-sm">Имя и фамилия</label><input value="Alex Morgan"
                                                                                       class="w-full rounded-xl border px-3 py-2.5 text-sm">
                    </div>
                    <div><label class="mb-1 block text-sm">Электронная почта</label><input value="alex@example.com"
                                                                                           class="w-full rounded-xl border px-3 py-2.5 text-sm">
                    </div>
                    <button class="justify-self-start rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white">Сохранить
                        изменения
                    </button>
                </form>
            </section>
            <section class="rounded-2xl border bg-white p-6"><h3 class="font-bold">Уведомления Telegram</h3>
                <p class="mt-1 text-sm text-slate-500">Получайте уведомления о сбоях и восстановлении сервисов.</p>
                <form class="mt-5 space-y-4" onsubmit="event.preventDefault();toast('Настройки saved (demo only)')">
                    <div><label class="mb-1 block text-sm">ID чата Telegram</label><input placeholder="123456789"
                                                                                          class="w-full max-w-md rounded-xl border px-3 py-2.5 text-sm">
                    </div>
                    <label class="flex items-center gap-2 text-sm"><input type="checkbox" checked> Включить уведомления
                        Telegram</label>
                    <div class="flex gap-2">
                        <button class="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white">Сохранить настройки
                        </button>
                        <button type="button" onclick="toast('Тестовое сообщение поставлено в очередь (только демо)')"
                                class="rounded-xl border px-4 py-2 text-sm">Отправить тест
                        </button>
                    </div>
                </form>
            </section>
            <section class="rounded-2xl border bg-white p-6"><h3 class="font-bold">Безопасность</h3>
                <form class="mt-4 grid max-w-md gap-3"
                      onsubmit="event.preventDefault();toast('Пароль updated (demo only)')"><input type="password"
                                                                                                   placeholder="Текущий пароль"
                                                                                                   class="rounded-xl border px-3 py-2.5 text-sm"><input
                    type="password" placeholder="Новый пароль" class="rounded-xl border px-3 py-2.5 text-sm">
                    <button class="justify-self-start rounded-xl border px-4 py-2 text-sm">Обновить пароль</button>
                </form>
            </section>
        </div>
    </AppLayout>
</template>

<style scoped>

</style>
