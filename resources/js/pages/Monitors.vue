<script setup lang="ts">
import {t} from "@/plugins/i18n";
import AppLayout from "@/layouts/AppLayout.vue";
</script>

<template>
    <AppLayout :title="t('nav.monitors')">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><h2 class="text-2xl font-bold">Мониторы</h2>
                <p class="mt-1 text-sm text-slate-500">Управляйте сайтами и конечными точками API.</p></div>
            <button onclick="modal('addModal',true)"
                    class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">＋ Добавить монитор
            </button>
        </div>
        <div class="mb-4 flex flex-wrap gap-2">
            <button class="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">Всего: 12</button>
            <button class="rounded-lg px-3 py-2 text-sm text-slate-500">Доступны: 10</button>
            <button class="rounded-lg px-3 py-2 text-sm text-slate-500">Недоступен 2</button>
            <input id="search" oninput="filterRows()" placeholder="Поиск мониторов..."
                   class="ml-auto rounded-xl border bg-white px-3 py-2.5 text-sm"></div>
        <div class="overflow-hidden rounded-2xl border bg-white">
            <div class="overflow-x-auto">
                <table class="w-full min-w-[750px] text-left text-sm">
                    <thead class="bg-slate-50 text-xs uppercase text-slate-400">
                    <tr>
                        <th class="px-5 py-3">Монитор</th>
                        <th class="px-5 py-3">Статус</th>
                        <th class="px-5 py-3">Ответ</th>
                        <th class="px-5 py-3">Интервал</th>
                        <th class="px-5 py-3">Последняя проверка</th>
                        <th class="px-5 py-3">Действия</th>
                    </tr>
                    </thead>
                    <tbody id="monitorRows" class="divide-y">
                    <tr data-name="production api">
                        <td class="px-5 py-4"><a href="monitor-details.html" class="font-semibold">API продакшена</a>
                            <p class="text-xs text-slate-400">https://api.example.com/health</p></td>
                        <td class="px-5 py-4 text-emerald-700">● Доступен</td>
                        <td class="px-5 py-4">142 ms</td>
                        <td class="px-5 py-4">5 мин.</td>
                        <td class="px-5 py-4 text-slate-500">32 сек. назад</td>
                        <td class="px-5 py-4">
                            <button onclick="toast('Действие доступно только в демо')"
                                    class="rounded-lg border px-3 py-1.5 text-xs">•••
                            </button>
                        </td>
                    </tr>
                    <tr data-name="main website">
                        <td class="px-5 py-4"><a href="monitor-details.html" class="font-semibold">Основной сайт</a>
                            <p class="text-xs text-slate-400">https://www.example.com</p></td>
                        <td class="px-5 py-4 text-emerald-700">● Доступен</td>
                        <td class="px-5 py-4">218 ms</td>
                        <td class="px-5 py-4">1 мин.</td>
                        <td class="px-5 py-4 text-slate-500">41 сек. назад</td>
                        <td class="px-5 py-4">
                            <button onclick="toast('Действие доступно только в демо')"
                                    class="rounded-lg border px-3 py-1.5 text-xs">•••
                            </button>
                        </td>
                    </tr>
                    <tr data-name="payment gateway">
                        <td class="px-5 py-4"><a href="monitor-details.html" class="font-semibold">Платёжный шлюз</a>
                            <p class="text-xs text-slate-400">https://pay.example.com/health</p></td>
                        <td class="px-5 py-4 text-red-600">● Недоступен</td>
                        <td class="px-5 py-4">—</td>
                        <td class="px-5 py-4">1 мин.</td>
                        <td class="px-5 py-4 text-slate-500">1 мин. назад</td>
                        <td class="px-5 py-4">
                            <button onclick="toast('Действие доступно только в демо')"
                                    class="rounded-lg border px-3 py-1.5 text-xs">•••
                            </button>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
            <div class="border-t px-5 py-4 text-xs text-slate-400">Показаны примеры записей · Здесь будет постраничная
                навигация
            </div>
        </div>
        <div id="addModal" class="fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/40 p-4">
            <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
                <div class="mb-5 flex justify-between">
                    <div><h3 class="text-lg font-bold">Добавить монитор</h3>
                        <p class="text-sm text-slate-500">Добавьте сайт или конечную точку API.</p></div>
                    <button onclick="modal('addModal',false)" class="text-2xl text-slate-400">×</button>
                </div>
                <form
                    onsubmit="event.preventDefault();modal('addModal',false);toast('Монитор created (demo only)');this.reset()">
                    <label class="mb-1 block text-sm font-medium">Название монитора</label><input required
                                                                                                  placeholder="API продакшена"
                                                                                                  class="mb-4 w-full rounded-xl border px-3 py-2.5 text-sm"><label
                    class="mb-1 block text-sm font-medium">URL</label><input required type="url"
                                                                             placeholder="https://api.example.com/health"
                                                                             class="mb-4 w-full rounded-xl border px-3 py-2.5 text-sm">
                    <div class="grid grid-cols-2 gap-3">
                        <div><label class="mb-1 block text-sm">Интервал</label><select
                            class="w-full rounded-xl border px-3 py-2.5 text-sm">
                            <option>1 минута</option>
                            <option selected>5 минут</option>
                            <option>15 минут</option>
                        </select></div>
                        <div><label class="mb-1 block text-sm">Тайм-аут</label><select
                            class="w-full rounded-xl border px-3 py-2.5 text-sm">
                            <option>5 сек.</option>
                            <option selected>10 сек.</option>
                            <option>30 сек.</option>
                        </select></div>
                    </div>
                    <div class="mt-6 flex justify-end gap-2">
                        <button type="button" onclick="modal('addModal',false)"
                                class="rounded-xl border px-4 py-2 text-sm">Отмена
                        </button>
                        <button class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Создать
                            монитор
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </AppLayout>
</template>

<style scoped>

</style>
