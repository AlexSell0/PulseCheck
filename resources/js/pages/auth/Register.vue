<script setup lang="ts">
import AuthLayouts from "@/layouts/AuthLayouts.vue";
import {t} from "@/plugins/i18n";
import {ref} from "vue"
import InputComponent from "@/components/ui/form/InputComponent.vue";
import ButtonComponent from "@/components/ui/form/ButtonComponent.vue";
import LinkComponent from "@/components/ui/LinkComponent.vue";
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useFormErrors } from '@/composables/useFormErrors';
import AlertComponent from "@/components/ui/AlertComponent.vue";
import { useLoader } from '@/composables/useLoader';
const { withLoader } = useLoader();

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const formErrors = useFormErrors();

const formData = ref({
    'name': '',
    'email': '',
    'password': '',
})

async function submit() {
    await withLoader(async () => {
        try {
            const { name, email, password } = formData.value;
            await auth.register(name, email, password);

            router.push((route.query.redirect as string) ?? { name: 'home' });
        } catch (e) {
            formErrors.setFromException(e);
        } finally {

        }
    })
}
</script>

<template>
    <AuthLayouts>
        <h1 class="text-3xl font-bold">Создайте аккаунт</h1>
        <p class="mt-2 text-sm text-slate-500">
            Начните следить за своими сайтами и API.
        </p>
        <AlertComponent :text="formErrors.message.value" :items="formErrors.alertItems.value" type="error" class="mt-2" />
        <form class="mt-8 space-y-5">
            <InputComponent
                :name="t('form.name.fullname')"
                type="text"
                :placeholder="t('form.name.fullname')"
                autocomplete="off"
                required
                :value="formData.name"
                @input="value => formData.name = value"
                :errors="formErrors.fields.value"
                error-name="name"
            />
            <InputComponent
                :name="t('form.name.email')"
                type="email"
                placeholder="you@example.com"
                autocomplete="email"
                required
                @input="value => formData.email = value"
                :errors="formErrors.fields.value"
                error-name="email"
            />
            <InputComponent
                :name="t('form.name.password')"
                type="password"
                placeholder="******"
                autocomplete="off"
                required
                :value="formData.password"
                @input="value => formData.password = value"
                :errors="formErrors.fields.value"
                error-name="password"
            />
            <ButtonComponent @click.prevent="submit" type="submit">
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
