<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps({
    activeMatch: { type: String, required: true }
});

const route = useRoute();

const isActive = computed(() =>
    route.name?.startsWith(props.activeMatch)
);

const linkClasses = computed(() => ({
    'bg-indigo-50 text-indigo-700 font-semibold': isActive.value,
    'text-slate-600 hover:bg-slate-50': !isActive.value
}));
</script>

<template>
    <router-link class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm" :class="linkClasses">
        <slot/>
    </router-link>
</template>

<style scoped>

</style>
