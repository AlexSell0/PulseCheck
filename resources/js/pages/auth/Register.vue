<script setup lang="ts">
import AuthLayouts from "@/layouts/AuthLayouts.vue";
import {t} from "@/plugins/i18n";
import {ref} from "vue"
import InputComponent from "@/components/ui/form/InputComponent.vue";
import ButtonComponent from "@/components/ui/form/ButtonComponent.vue";
import LinkComponent from "@/components/ui/LinkComponent.vue";
const errors = ref(null)
</script>

<template>
    <AuthLayouts>
        <h1 class="text-3xl font-bold">Создайте аккаунт</h1>
        <p class="mt-2 text-sm text-slate-500">
            Начните следить за своими сайтами и API.
        </p>
        <form class="mt-8 space-y-5" onsubmit=" event.preventDefault(); window.location.href = '/'; ">
            <InputComponent
                :name="t('form.name.fullname')"
                type="text"
                :placeholder="t('form.name.fullname')"
                autocomplete="off"
                required
                value=""
                :errors="errors"
                error-name="fullname"
            />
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
                {{ t('form.buttons.createAccount') }}
            </ButtonComponent>
        </form>
        <p class="mt-7 text-center text-sm text-slate-500">
            {{ t('page.register.info') }}

            <LinkComponent :to="{name: 'login'}" :to-obj="{ name: t('form.buttons.login') }">{{ t('form.buttons.login') }}</LinkComponent>

        </p>
    </AuthLayouts>
</template>

<style scoped></style>
