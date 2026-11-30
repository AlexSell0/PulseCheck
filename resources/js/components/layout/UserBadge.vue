<script setup lang="ts">
import {computed} from "vue"

const props = defineProps<{
    userName?: string,
}>();

const initials = computed(()=>{
    if(!props.userName) return ''
    return props.userName
        .trim()
        .split(/\s+/)
        .map(word => word[0])
        .join('')
        .toUpperCase();
})

</script>

<template>
    <span v-if="initials" class="rounded-full bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700">{{ initials }}</span>
</template>

<style scoped>

</style>
