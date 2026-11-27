<script setup lang="ts">
import { computed } from 'vue'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'ghost'

const props = withDefaults(defineProps<{
    variant?: ButtonVariant
}>(), {
    variant: 'primary',
})

const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
    secondary: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700',
    ghost: 'text-indigo-600 hover:bg-indigo-50',
}

const classes = computed(() => [
    'w-full rounded-xl py-3 text-sm font-semibold transition-colors',
    variantClasses[props.variant],
])
</script>

<template>
    <button
        type="button"
        :class="classes"
    >
        <slot/>
    </button>
</template>

<style scoped>

</style>
