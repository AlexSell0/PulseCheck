<script setup lang="ts">
import LoaderComponent from '@/components/layout/LoaderComponent.vue';
import { useLoader } from '@/composables/useLoader';

const { isLoading, message } = useLoader();

</script>

<template>
    <router-view />

    <LoaderComponent :is-loading="isLoading" :message="message" />
</template>
