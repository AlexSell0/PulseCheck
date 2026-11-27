<script setup lang="ts">
import { nextTick, ref } from "vue";
import { CircleHelp } from "@lucide/vue";

const props = withDefaults(
    defineProps<{
        text?: string;
    }>(),
    {
        text: "",
    },
);

const rootRef = ref<HTMLElement | null>(null);
const tooltipRef = ref<HTMLElement | null>(null);
const isVisible = ref(false);
const tooltipStyle = ref<Record<string, string>>({});

async function updateTooltipPosition(): Promise<void> {
    await nextTick();

    const root = rootRef.value;
    const tooltip = tooltipRef.value;
    if (!root || !tooltip) return;

    const padding = 8;
    const gap = 6;
    const rootRect = root.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let left = rootRect.left + rootRect.width / 2 - tooltipRect.width / 2;
    left = Math.max(
        padding,
        Math.min(left, window.innerWidth - tooltipRect.width - padding),
    );

    let top = rootRect.top - tooltipRect.height - gap;
    if (top < padding) {
        top = rootRect.bottom + gap;
    }

    tooltipStyle.value = {
        left: `${left}px`,
        top: `${top}px`,
    };
}

async function showTooltip(): Promise<void> {
    isVisible.value = true;
    await updateTooltipPosition();
}

function hideTooltip(): void {
    isVisible.value = false;
}
</script>

<template>
    <span
        ref="rootRef"
        class="relative inline-flex shrink-0"
        @mouseenter="showTooltip"
        @mouseleave="hideTooltip"
        @focusin="showTooltip"
        @focusout="hideTooltip"
    >
        <slot name="trigger">
            <button
                type="button"
                class="inline-flex h-4 w-4 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                aria-label="Показать подсказку"
            >
                <CircleHelp class="h-4 w-4" aria-hidden="true" />
            </button>
        </slot>

        <Teleport to="body">
            <div
                v-if="isVisible"
                ref="tooltipRef"
                class="fixed z-[9999] w-max max-w-[min(20rem,calc(100vw-16px))] break-words rounded-md bg-gray-900/90 px-2.5 py-1 text-xs leading-relaxed text-white shadow-lg pointer-events-none"
                :style="tooltipStyle"
            >
                <slot name="content">{{ props.text }}</slot>
            </div>
        </Teleport>
    </span>
</template>
