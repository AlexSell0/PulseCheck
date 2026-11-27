<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

type LinkVariant = 'primary' | 'muted' | 'danger'

const props = withDefaults(defineProps<{
    to: RouteLocationRaw
    variant?: LinkVariant
}>(), {
    variant: 'primary',
})

const variantClasses: Record<LinkVariant, string> = {
    primary: 'font-semibold text-indigo-600 hover:text-indigo-700',
    muted: 'text-slate-400 hover:text-slate-600',
    danger: 'font-semibold text-red-600 hover:text-red-700',
}

const classes = computed(() => variantClasses[props.variant])
</script>

<template>
    <router-link :to="to" :class="classes">
        <slot />
    </router-link>
</template>
