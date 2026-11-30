<script setup lang="ts">
import SidebarComponent from "@/components/layout/SidebarComponent.vue";
import { t } from "@/plugins/i18n";
import UserBadge from "@/components/layout/UserBadge.vue";
import {useUser} from "@/composables/useUser";

defineProps<{
    title?: string;
}>();

const { userName } = useUser();
</script>

<template>
    <SidebarComponent />
    <div class="lg:pl-64">
        <header
            class="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b bg-white/95 px-5 backdrop-blur"
        >
            <div>
                <p class="text-xs text-slate-400">
                    {{ t("project.workspace") }} / {{ title }}
                </p>
                <h1 class="font-bold">{{ title }}</h1>
            </div>
            <UserBadge :userName="userName" />
        </header>
        <main class="mx-auto max-w-[1440px] p-5 md:p-8">
            <slot name="default" />
        </main>
    </div>
    <div
        id="toast"
        class="fixed bottom-5 right-5 z-50 hidden rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl"
    ></div>
</template>

<style scoped></style>
