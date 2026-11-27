<script setup lang="ts">
import {ref} from "vue";
import NavLinkComponent from "@/components/layout/NavLinkComponent.vue";
import { t } from '@/plugins/i18n'

const links = ref([
    {
        name: "home",
        icon: "▦",
        title: t('nav.dashboard') ,
    },
    {
        name: "monitors",
        icon: "▣",
        title: t('nav.monitors') ,
    },
    {
        name: "incidents",
        icon: "⚠",
        title: t('nav.incidents') ,
    },
    {
        name: "settings",
        icon: "⚙",
        title: t('nav.settings') ,
    },
    {
        name: "status-pages",
        icon: "◎",
        title: t('nav.status-pages') ,
    },
    {
        name: "monitor-details",
        icon: "▦",
        title: "monitor-details",

    },
    {
        name: "public-status",
        icon: "▦",
        title: "public-status",
    },
])
</script>

<template>
    <aside class="fixed inset-y-0 left-0 hidden w-64 border-r bg-white p-5 lg:flex lg:flex-col">
        <router-link :to="{name: 'settings'}" class="mb-9 flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-xl font-bold text-white">P</span>
            <span>
                <b class="block text-lg">PulseCheck</b>
                <small class="text-xs text-slate-400">Мониторинг доступности</small>
            </span>
        </router-link>

        <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Рабочая область
        </p>

        <nav class="space-y-1">
            <NavLinkComponent v-for="link in links" :to="{ name: link.name }" :activeMatch="link.name">
                <span>▣</span> {{ link.title }}
            </NavLinkComponent>
        </nav>

        <div class="mt-auto rounded-xl bg-slate-50 p-4 text-xs">
            <b class="text-emerald-700">● Все системы работают штатно</b>
            <p class="mt-2 text-slate-500">Автоматические проверки включены.</p>
        </div>

        <div class="mt-5 border-t pt-4 text-sm">
            <b>Alex Morgan</b>
            <p class="text-xs text-slate-400">Демо-аккаунт</p>
        </div>
    </aside>
</template>

<style scoped>

</style>
