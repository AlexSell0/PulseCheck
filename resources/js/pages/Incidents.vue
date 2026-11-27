<script setup lang="ts">
import AppLayout from "@/layouts/AppLayout.vue";
import {t} from "@/plugins/i18n";
</script>

<template>
    <AppLayout :title="t('nav.incidents')">
        <div class="mb-6">
            <h2 class="text-2xl font-bold">Инциденты</h2>
            <p class="mt-1 text-sm text-slate-500">
                Отслеживайте сбои и восстановление сервисов.
            </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Открытые инциденты</p>
                <b class="mt-2 block text-3xl text-red-600">2</b>
            </div>
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Решено за 30 дней</p>
                <b class="mt-2 block text-3xl">7</b>
            </div>
            <div class="rounded-2xl border bg-white p-5">
                <p class="text-sm text-slate-500">Среднее время решения</p>
                <b class="mt-2 block text-3xl">8m 24s</b>
            </div>
        </div>
        <div class="mt-5 space-y-3">
            <article class="rounded-2xl border border-red-200 bg-white p-5">
                <div class="flex flex-wrap justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="font-bold">
                                Платёжный шлюз недоступен
                            </h3>
                            <span
                                class="rounded-full bg-red-50 text-red-600 px-2 py-1 text-[11px] font-bold"
                            >ОТКРЫТ</span
                            >
                        </div>
                        <p class="mt-1 text-sm text-slate-500">
                            pay.example.com · HTTP 502 Ошибка шлюза
                        </p>
                        <p class="mt-3 text-xs text-slate-400">
                            Начало сегодня в 21:30 · Длится 12 минут
                        </p>
                    </div>
                    <a
                        href="monitor-details.html"
                        class="text-sm font-semibold text-indigo-600"
                    >Открыть монитор →</a
                    >
                </div>
            </article>
            <article class="rounded-2xl border border-red-200 bg-white p-5">
                <div class="flex flex-wrap justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="font-bold">
                                Тестовый API недоступен
                            </h3>
                            <span
                                class="rounded-full bg-red-50 text-red-600 px-2 py-1 text-[11px] font-bold"
                            >ОТКРЫТ</span
                            >
                        </div>
                        <p class="mt-1 text-sm text-slate-500">
                            staging.example.com · Истекло время ожидания
                            соединения
                        </p>
                        <p class="mt-3 text-xs text-slate-400">
                            Начало сегодня в 21:38 · Длится 4 минуты
                        </p>
                    </div>
                    <a
                        href="monitor-details.html"
                        class="text-sm font-semibold text-indigo-600"
                    >Открыть монитор →</a
                    >
                </div>
            </article>
            <article
                class="rounded-2xl border border-slate-200 bg-white p-5"
            >
                <div class="flex flex-wrap justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="font-bold">
                                Основной сайт восстановлен
                            </h3>
                            <span
                                class="rounded-full bg-emerald-50 text-emerald-700 px-2 py-1 text-[11px] font-bold"
                            >РЕШЁН</span
                            >
                        </div>
                        <p class="mt-1 text-sm text-slate-500">
                            www.example.com · HTTP 200 OK
                        </p>
                        <p class="mt-3 text-xs text-slate-400">
                            Решено сегодня в 18:42 · Длительность 3 минуты
                        </p>
                    </div>
                    <a
                        href="monitor-details.html"
                        class="text-sm font-semibold text-indigo-600"
                    >Открыть монитор →</a
                    >
                </div>
            </article>
        </div>
    </AppLayout>
</template>

<style scoped></style>
