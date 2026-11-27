<script setup lang="ts">
defineProps<{
    title?: string,
    description?: string,
}>();
import { t } from '@/plugins/i18n'

</script>

<template>
    <div class="grid min-h-screen lg:grid-cols-2">
        <section class="flex items-center justify-center bg-white px-6 py-12">
            <div class="w-full max-w-md">
                <router-link to="/" class="mb-10 inline-flex items-center gap-3">
                    <span class="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-xl font-bold text-white">{{ t('project.character') }}</span>
                    <b class="text-xl">{{ t('project.name') }}</b>
                </router-link>

                <h1 class="text-3xl font-bold" v-if="title">{{ title }}</h1>
                <p class="mt-2 text-sm text-slate-500" v-if="description">
                    {{ description }}
                </p>

                <slot name="default"/>
            </div>
        </section>
        <section
            class="hidden items-center justify-center bg-slate-950 px-12 text-white lg:flex"
        >
            <div class="max-w-lg">
                <div class="mb-8 text-4xl">⌁</div>
                <h2 class="text-4xl font-bold leading-tight">
                    {{ t('page.authLayout.title') }}
                </h2>
                <p class="mt-5 text-lg leading-8 text-slate-400">
                    {{ t('page.authLayout.description') }}
                </p>
                <div
                    class="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                    <div class="flex justify-between text-sm">
                        <span class="text-slate-300">{{ t('page.authLayout.text') }}</span><b class="text-emerald-400">99.98%</b>
                    </div>
                    <div class="mt-4 h-2 rounded-full bg-emerald-400"></div>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>

</style>
