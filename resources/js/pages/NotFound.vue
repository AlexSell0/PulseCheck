<script setup lang="ts">
import { House, ArrowLeft } from '@lucide/vue';
</script>

<template>
    <!-- fixed inset-0: страница занимает весь экран независимо от родительской разметки -->
    <div class="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-slate-50 px-4 py-10">
        <div class="p-4 w-full max-w-md rounded-xl bg-white p-8 text-center shadow-sm">
            <h1 class="text-5xl font-bold text-slate-900">404</h1>

            <p class="mt-2 text-xl font-medium text-slate-800">Страница не найдена</p>

            <p class="mx-auto mt-4 max-w-xs text-sm text-slate-500">
                Такой страницы нет или она была перемещена — возможно, монитор уже следит за ней в другом месте.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <router-link
                    to="/"
                    class="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-700 active:scale-95"
                >
                    <House class="h-4 w-4" />
                    На главную
                </router-link>

                <button
                    type="button"
                    class="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-slate-50 active:scale-95"
                    @click="$router.back()"
                >
                    <ArrowLeft class="h-4 w-4" />
                    Назад
                </button>
            </div>
        </div>
    </div>
</template>
