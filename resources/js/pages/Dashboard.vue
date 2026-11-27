<script setup lang="ts">
import AppLayout from "@/layouts/AppLayout.vue";
import { t } from '@/plugins/i18n'
</script>

<template>
    <AppLayout :title="t('nav.dashboard')">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-sm text-slate-500">
                    Понедельник, 23 ноября 2026
                </p>
                <h2 class="mt-1 text-2xl font-bold">
                    Добрый вечер, Alex 👋
                </h2>
                <p class="mt-1 text-sm text-slate-500">
                    Вот что происходит с вашими сервисами.
                </p>
            </div>
            <a
                href="monitors.html"
                class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
            >＋ Добавить монитор</a
            >
        </div>
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Всего мониторов</p>
                <p class="mt-3 text-3xl font-bold">12</p>
                <p class="mt-2 text-xs text-slate-400">По всем сервисам</p>
            </div>
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Работает</p>
                <p class="mt-3 text-3xl font-bold">10</p>
                <p class="mt-2 text-xs text-emerald-600">83,3% мониторов</p>
            </div>
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Недоступен</p>
                <p class="mt-3 text-3xl font-bold">2</p>
                <p class="mt-2 text-xs text-red-600">
                    2 открытых инцидента
                </p>
            </div>
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Среднее время ответа</p>
                <p class="mt-3 text-3xl font-bold">184 ms</p>
                <p class="mt-2 text-xs text-emerald-600">
                    ↓ 12% по сравнению с прошлым периодом
                </p>
            </div>
        </div>
        <div class="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
            <section class="rounded-2xl border bg-white p-5">
                <h3 class="font-bold">Время ответа</h3>
                <p class="text-xs text-slate-400">
                    Среднее время ответа · за последние 24 часа
                </p>
                <div class="mt-4 h-64">
                    <canvas id="response"></canvas>
                </div>
            </section>
            <section class="rounded-2xl border bg-white p-5">
                <h3 class="font-bold">Доступность</h3>
                <p class="text-xs text-slate-400">За последние 7 дней</p>
                <div class="mt-4 h-52">
                    <canvas id="uptime"></canvas>
                </div>
                <div
                    class="mt-3 flex justify-between border-t pt-4 text-sm"
                >
                        <span class="text-slate-500">Общая доступность</span
                        ><b class="text-emerald-600">99.92%</b>
                </div>
            </section>
        </div>
        <section class="mt-5 overflow-hidden rounded-2xl border bg-white">
            <div class="flex justify-between border-b px-5 py-4">
                <div>
                    <h3 class="font-bold">Мониторы</h3>
                    <p class="text-xs text-slate-400">
                        Текущий статус ваших адресов
                    </p>
                </div>
                <a
                    href="monitors.html"
                    class="text-sm font-semibold text-indigo-600"
                >Показать все →</a
                >
            </div>
            <div class="overflow-x-auto">
                <table class="w-full min-w-[650px] text-left text-sm">
                    <thead
                        class="bg-slate-50 text-xs uppercase text-slate-400"
                    >
                    <tr>
                        <th class="px-5 py-3">Монитор</th>
                        <th class="px-5 py-3">Статус</th>
                        <th class="px-5 py-3">Ответ</th>
                        <th class="px-5 py-3">Доступность</th>
                        <th class="px-5 py-3">Последняя проверка</th>
                    </tr>
                    </thead>
                    <tbody class="divide-y">
                    <tr>
                        <td class="px-5 py-4">
                            <a
                                href="monitor-details.html"
                                class="font-semibold"
                            >API продакшена</a
                            >
                            <p class="text-xs text-slate-400">
                                api.example.com
                            </p>
                        </td>
                        <td class="px-5 py-4 text-emerald-700">
                            ● Доступен
                        </td>
                        <td class="px-5 py-4">142 ms</td>
                        <td class="px-5 py-4">99.98%</td>
                        <td class="px-5 py-4 text-slate-500">
                            32 сек. назад
                        </td>
                    </tr>
                    <tr>
                        <td class="px-5 py-4">
                            <a
                                href="monitor-details.html"
                                class="font-semibold"
                            >Основной сайт</a
                            >
                            <p class="text-xs text-slate-400">
                                www.example.com
                            </p>
                        </td>
                        <td class="px-5 py-4 text-emerald-700">
                            ● Доступен
                        </td>
                        <td class="px-5 py-4">218 ms</td>
                        <td class="px-5 py-4">100%</td>
                        <td class="px-5 py-4 text-slate-500">
                            41 сек. назад
                        </td>
                    </tr>
                    <tr>
                        <td class="px-5 py-4">
                            <a
                                href="monitor-details.html"
                                class="font-semibold"
                            >Платёжный шлюз</a
                            >
                            <p class="text-xs text-slate-400">
                                pay.example.com
                            </p>
                        </td>
                        <td class="px-5 py-4 text-red-600">
                            ● Недоступен
                        </td>
                        <td class="px-5 py-4">—</td>
                        <td class="px-5 py-4">98.41%</td>
                        <td class="px-5 py-4 text-slate-500">
                            1 мин. назад
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </section>
        <div class="mt-5 grid gap-5 md:grid-cols-2">
            <section class="rounded-2xl border bg-white p-5">
                <div class="mb-3 flex justify-between">
                    <h3 class="font-bold">Открытые инциденты</h3>
                    <a href="incidents.html" class="text-sm text-indigo-600"
                    >Показать все</a
                    >
                </div>
                <p class="border-b py-3 text-sm">
                    <b>Платёжный шлюз недоступен</b
                    ><span class="block text-xs text-slate-400"
                >HTTP 502 · 12 мин. назад</span
                >
                </p>
                <p class="py-3 text-sm">
                    <b>Тестовый API недоступен</b
                    ><span class="block text-xs text-slate-400"
                >Истекло время ожидания соединения · 4 мин.
                            назад</span
                >
                </p>
            </section>
            <section class="rounded-2xl border bg-white p-5">
                <h3 class="font-bold">Уведомления Telegram</h3>
                <p class="mt-2 text-sm text-slate-500">
                    Подключите Telegram, чтобы получать уведомления о сбоях
                    и восстановлении сервисов.
                </p>
                <a
                    href="settings.html"
                    class="mt-4 inline-block rounded-lg border px-3 py-2 text-sm font-semibold"
                >Настроить →</a
                >
            </section>
        </div>
    </AppLayout>
</template>

<style scoped></style>
