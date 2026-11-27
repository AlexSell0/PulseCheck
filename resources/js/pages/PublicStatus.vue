<script setup lang="ts">

</script>

<template>
<header class="border-b bg-white">
    <div class="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
        <a href="/"
                                                                                  class="flex items-center gap-2 font-bold"><span
        class="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">P</span>PulseCheck</a><span
        class="text-xs text-slate-400">ПУБЛИЧНАЯ СТРАНИЦА СТАТУСА</span></div>
</header>
<main class="mx-auto max-w-4xl px-5 py-12">
    <p class="text-sm font-semibold text-slate-400">СЕРВИСЫ ACME</p>
    <h1 class="mt-2 text-3xl font-bold">Статус системы</h1>
    <p class="mt-2 text-sm text-slate-500">Текущая доступность наших сервисов.</p>
    <div class="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><h2
        class="text-lg font-bold text-emerald-900">✓ Все системы работают штатно</h2>
        <p class="mt-1 text-sm text-emerald-700">Известных проблем в работе сервисов нет.</p></div>
    <section class="mt-8 overflow-hidden rounded-2xl border bg-white"><h3 class="border-b px-6 py-4 font-bold">
        Сервисы</h3>
        <div class="divide-y">
            <div class="flex items-center justify-between px-6 py-5">
                <div><b>Основной сайт</b>
                    <p class="mt-1 text-xs text-slate-400">www.example.com</p></div>
                <span
                    class="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Работает</span>
            </div>
            <div class="flex items-center justify-between px-6 py-5">
                <div><b>API продакшена</b>
                    <p class="mt-1 text-xs text-slate-400">api.example.com</p></div>
                <span
                    class="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Работает</span>
            </div>
            <div class="flex items-center justify-between px-6 py-5">
                <div><b>Портал клиентов</b>
                    <p class="mt-1 text-xs text-slate-400">app.example.com</p></div>
                <span
                    class="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Работает</span>
            </div>
        </div>
    </section>
    <section class="mt-8"><h3 class="mb-4 font-bold">Прошедшие инциденты</h3>
        <div class="rounded-2xl border bg-white p-6 text-sm text-slate-500">За последние 7 дней сбоев не было.</div>
    </section>
    <p class="mt-10 text-center text-xs text-slate-400">Работает на PulseCheck · Обновлено только что</p>
</main>
</template>

<style scoped>

</style>
