<script setup lang="ts">
import {ref} from "vue"
import AuthLayouts from "@/layouts/AuthLayouts.vue";
import { t } from '@/plugins/i18n'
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
    'email': '',
    'password': '',
})

async function submit() {
    await withLoader(async () => {
        try {
            const { email, password } = formData.value;
            await auth.login(email, password);

            router.push((route.query.redirect as string) ?? { name: 'home' });
        } catch (e) {
            formErrors.setFromException(e);
        } finally {

        }
    })
}
</script>

<template>
    <AuthLayouts :title="t('page.login.title')" :description="t('page.login.description')">
        <AlertComponent :text="formErrors.message.value" :items="formErrors.alertItems.value" type="error" class="mt-2" />

        <form class="mt-8 space-y-5">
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
