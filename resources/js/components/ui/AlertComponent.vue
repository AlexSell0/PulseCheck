<script setup lang="ts">
const props = defineProps<{
    text?: string | null,
    type: string,
}>()
</script>

<template>
    <div v-if="props.text" class="p-4 mb-4 text-sm rounded-lg whitespace-pre-line"
         :class="{'text-red-700 bg-red-100': props.type === 'error', 'text-green-700 bg-green-100': props.type === 'success'}"
         role="alert">
        <span class="font-medium" v-if="type === 'error'">Ошибка!</span>
        <span class="font-medium" v-else>Успех!</span>
        {{ props.text }}
    </div>
</template>

<style scoped>

</style>
