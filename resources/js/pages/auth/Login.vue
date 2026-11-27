<script setup lang="ts">
import {ref} from "vue"
import AuthLayouts from "@/layouts/AuthLayouts.vue";
import { t } from '@/plugins/i18n'
import InputComponent from "@/components/ui/form/InputComponent.vue";
import ButtonComponent from "@/components/ui/form/ButtonComponent.vue";
import LinkComponent from "@/components/ui/LinkComponent.vue";

const errors = ref(null)
</script>

<template>
    <AuthLayouts :title="t('page.login.title')" :description="t('page.login.description')">
        <form
            class="mt-8 space-y-5"
            onsubmit="event.preventDefault(); window.location.href = 'index.html';"
        >
            <InputComponent
                :name="t('form.name.email')"
                type="email"
                placeholder="you@example.com"
                autocomplete="email"
                required
                value=""
                :errors="errors"
                error-name="email"
            />
            <InputComponent
                :name="t('form.name.password')"
                type="password"
                placeholder="******"
                autocomplete="off"
                required
                value=""
                :errors="errors"
                error-name="password"
            />

            <ButtonComponent>
                {{ t('form.buttons.login') }}
            </ButtonComponent>
        </form>
        <p class="mt-7 text-center text-sm text-slate-500">
            {{ t('page.login.info') }}
            <LinkComponent :to="{name: 'register'}" :to-obj="{ name: t('form.buttons.login') }">{{ t('form.buttons.createAccount') }}</LinkComponent>
        </p>
    </AuthLayouts>

</template>

<style scoped></style>
