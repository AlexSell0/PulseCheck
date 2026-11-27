<script setup lang="ts">
import {t} from "@/plugins/i18n";
import AppLayout from "@/layouts/AppLayout.vue";
</script>

<template>
    <AppLayout :title="t('nav.monitor-details')">
        <div class="mb-6"><a href="monitors.html" class="text-sm font-semibold text-indigo-600">← Назад к мониторам</a>
            <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div class="flex items-center gap-3"><h2 class="text-2xl font-bold">API продакшена</h2><span
                        class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">● Работает</span>
                    </div>
                    <p class="mt-2 text-sm text-slate-500">https://api.example.com/health</p></div>
                <button onclick="toast('Проверка поставлена в очередь (только демо)')"
                        class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">↻ Проверить сейчас
                </button>
            </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div class="rounded-2xl border bg-white p-5"><p class="text-sm text-slate-500">Доступность (30 дней)</p><b
                class="mt-2 block text-2xl text-emerald-600">99.98%</b></div>
            <div class="rounded-2xl border bg-white p-5"><p class="text-sm text-slate-500">Среднее время ответа</p><b
                class="mt-2 block text-2xl">142 ms</b></div>
            <div class="rounded-2xl border bg-white p-5"><p class="text-sm text-slate-500">Интервал проверки</p><b
                class="mt-2 block text-2xl">5 мин.</b></div>
            <div class="rounded-2xl border bg-white p-5"><p class="text-sm text-slate-500">Последняя проверка</p><b
                class="mt-2 block text-2xl">32 сек. назад</b></div>
        </div>
        <div class="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
            <section class="rounded-2xl border bg-white p-5"><h3 class="font-bold">Время ответа</h3>
                <p class="text-xs text-slate-400">За последние 24 часа</p>
                <div class="mt-4 h-64">
                    <canvas id="detailChart"></canvas>
                </div>
            </section>
            <section class="rounded-2xl border bg-white p-5"><h3 class="font-bold">Настройки проверки</h3>
                <dl class="mt-4 space-y-4 text-sm">
                    <div class="flex justify-between">
                        <dt class="text-slate-500">Метод</dt>
                        <dd class="font-semibold">GET</dd>
                    </div>
                    <div class="flex justify-between">
                        <dt class="text-slate-500">Ожидаемый статус</dt>
                        <dd class="font-semibold">200</dd>
                    </div>
                    <div class="flex justify-between">
                        <dt class="text-slate-500">Тайм-аут</dt>
                        <dd class="font-semibold">10 секунд</dd>
                    </div>
                    <div class="flex justify-between">
                        <dt class="text-slate-500">Ошибок подряд</dt>
                        <dd class="font-semibold">0</dd>
                    </div>
                </dl>
            </section>
        </div>
        <section class="mt-5 overflow-hidden rounded-2xl border bg-white">
            <div class="border-b px-5 py-4"><h3 class="font-bold">Последние проверки</h3>
                <p class="text-xs text-slate-400">Последние результаты проверок</p></div>
            <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 text-xs uppercase text-slate-400">
                <tr>
                    <th class="px-5 py-3">Время</th>
                    <th class="px-5 py-3">Статус</th>
                    <th class="px-5 py-3">HTTP</th>
                    <th class="px-5 py-3">Ответ</th>
                </tr>
                </thead>
                <tbody class="divide-y">
                <tr>
                    <td class="px-5 py-4">21:42:12</td>
                    <td class="px-5 py-4 text-emerald-700">● Успешно</td>
                    <td class="px-5 py-4">200</td>
                    <td class="px-5 py-4">142 ms</td>
                </tr>
                <tr>
                    <td class="px-5 py-4">21:37:12</td>
                    <td class="px-5 py-4 text-emerald-700">● Успешно</td>
                    <td class="px-5 py-4">200</td>
                    <td class="px-5 py-4">151 ms</td>
                </tr>
                </tbody>
            </table>
        </section>
    </AppLayout>
</template>

<style scoped>

</style>
