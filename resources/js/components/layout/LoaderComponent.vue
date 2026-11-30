<script setup lang="ts">
defineProps<{
    isLoading: boolean;
    message?: string;
}>();
</script>

<template>
    <Teleport to="body">
        <Transition
            enter-active-class="transition-opacity duration-200 ease-out"
            enter-from-class="opacity-0"
            leave-active-class="transition-opacity duration-150 ease-in"
            leave-to-class="opacity-0"
        >
            <div
                v-if="isLoading"
                class="fixed inset-0 z-[9999] flex items-center justify-center"
                role="status"
                aria-live="polite"
                aria-label="Загрузка..."
            >
                <!-- затемнение фона -->
                <div class="absolute inset-0 bg-slate-900/55 backdrop-blur-sm" />

                <!-- центральный блок -->
                <div
                    class="relative z-10 flex flex-col items-center gap-5 rounded-2xl border border-white/15 bg-white/5 px-12 py-9 shadow-2xl"
                >
                    <div class="relative h-14 w-14">
                        <span
                            class="absolute inset-0 rounded-full border-[3px] border-transparent border-t-cyan-300
                                   animate-[spin_1s_cubic-bezier(0.68,-0.55,0.27,1.55)_infinite]"
                        />
                        <span
                            class="absolute inset-2 rounded-full border-[3px] border-transparent border-r-violet-400
                                   animate-[spin_1.3s_cubic-bezier(0.68,-0.55,0.27,1.55)_infinite_reverse]"
                        />
                        <span
                            class="absolute inset-4 rounded-full border-[3px] border-transparent border-b-emerald-400
                                   animate-[spin_0.8s_cubic-bezier(0.68,-0.55,0.27,1.55)_infinite]"
                        />
                    </div>

                    <p
                        v-if="message"
                        class="m-0 text-sm font-medium tracking-wide text-white/85"
                    >
                        {{ message }}
                    </p>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
