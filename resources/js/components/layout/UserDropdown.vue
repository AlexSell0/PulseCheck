<script setup lang="ts">
import { ref } from 'vue';
import { Ellipsis, User, Settings, LogOut } from '@lucide/vue';
import { useUser } from '@/composables/useUser';
import {t} from "@/plugins/i18n";

const { userName, logout } = useUser();

const isOpen = ref(false);
const triggerRef = ref<HTMLElement | null>(null);
const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
};

const closeMenu = () => {
    isOpen.value = false;
};
</script>

<template>
    <div class="relative mt-5 w-full border-t pt-4 text-sm">
        <div
            class="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 -mx-2 transition-colors hover:bg-gray-100"
            @click="toggleDropdown"
            ref="triggerRef"
        >
            <div class="min-w-0">
                <b class="block truncate">{{ userName }}</b>
                <p class="truncate text-xs text-slate-400">Демо-аккаунт</p>
            </div>
            <button class="shrink-0">
                <Ellipsis class="h-4 w-4 text-slate-400" />
            </button>
        </div>


        <!-- Меню открывается ВВЕРХ: bottom-full + mb-2 -->
        <transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
        >
            <div
                v-if="isOpen"
                v-click-outside="{ handler: closeMenu, exclude: [triggerRef] }"
                class="absolute bottom-full left-0 z-50 mb-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
            >
                <div class="p-1">
                    <router-link
                        :to="{name: 'settings'}"
                        @click="closeMenu"
                        class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
                    >
                        <Settings class="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                        <span>{{ t('nav.settings') }}</span>
                    </router-link>
                </div>
                <div class="border-t border-gray-100 p-1">
                    <button
                        class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                        @click.prevent="logout"
                    >
                        <LogOut class="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{{ t('project.logout') }}</span>
                    </button>
                </div>
            </div>
        </transition>
    </div>
</template>
