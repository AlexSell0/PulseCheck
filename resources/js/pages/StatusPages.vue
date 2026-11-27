<script setup lang="ts">
import {t} from "@/plugins/i18n";
import AppLayout from "@/layouts/AppLayout.vue";
</script>

<template>
    <AppLayout :title="t('nav.status-pages')">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><h2 class="text-2xl font-bold">Страницы статуса</h2>
                <p class="mt-1 text-sm text-slate-500">Делитесь с пользователями информацией о доступности сервисов.</p>
            </div>
            <button onclick="modal('statusModal',true)"
                    class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">＋ Создать страницу
                статуса
            </button>
        </div>
        <div class="grid gap-5 xl:grid-cols-2">
            <section class="rounded-2xl border bg-white p-5"><span
                class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Опубликована</span>
                <h3 class="mt-3 text-lg font-bold">Сервисы Acme</h3>
                <p class="mt-1 text-sm text-slate-500">Обзор состояния публичных сервисов</p>
                <div class="mt-5 rounded-xl bg-emerald-50 p-4"><b class="text-emerald-800">✓ Все системы работают
                    штатно</b>
                    <p class="mt-1 text-xs text-emerald-700">Обновлено только что</p></div>
                <div class="mt-4 flex justify-between"><span
                    class="text-xs text-slate-500">pulsecheck.demo/status/acme</span><a href="public-status.html"
                                                                                        class="text-sm font-semibold text-indigo-600">Предпросмотр
                    →</a></div>
            </section>
            <section
                class="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed bg-white p-6 text-center">
                <span class="text-3xl text-indigo-600">＋</span><b class="mt-3">Создать ещё одну страницу статуса</b>
                <p class="mt-1 text-sm text-slate-500">Объедините мониторы и поделитесь публичной ссылкой на статус.</p>
                <button onclick="modal('statusModal',true)"
                        class="mt-4 rounded-xl border px-4 py-2 text-sm font-semibold">Создать страницу
                </button>
            </section>
        </div>
        <div id="statusModal" class="fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/40 p-4">
            <div class="w-full max-w-lg rounded-2xl bg-white p-6">
                <div class="mb-5 flex justify-between"><h3 class="font-bold">Создать страницу статуса</h3>
                    <button onclick="modal('statusModal',false)">×</button>
                </div>
                <form onsubmit="event.preventDefault();modal('statusModal',false);toast('Создано (только демо)')"><label
                    class="mb-1 block text-sm">Название страницы</label><input required placeholder="Сервисы Acme"
                                                                               class="mb-4 w-full rounded-xl border px-3 py-2.5"><label
                    class="mb-1 block text-sm">Часть URL</label><input required placeholder="acme"
                                                                       class="mb-4 w-full rounded-xl border px-3 py-2.5">
                    <p class="mb-2 text-sm font-medium">Мониторы</p><label class="mb-2 block text-sm"><input
                        type="checkbox" checked> API продакшена</label><label class="mb-2 block text-sm"><input
                        type="checkbox" checked> Основной сайт</label>
                    <div class="mt-5 flex justify-end gap-2">
                        <button type="button" onclick="modal('statusModal',false)" class="rounded-xl border px-4 py-2">
                            Отмена
                        </button>
                        <button class="rounded-xl bg-indigo-600 px-4 py-2 text-white">Создать</button>
                    </div>
                </form>
            </div>
        </div>
    </AppLayout>
</template>

<style scoped>

</style>
