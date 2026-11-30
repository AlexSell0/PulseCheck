<script setup lang="ts">
import {watch, ref} from 'vue'
import HelpTooltipComponent from '@/components/ui/HelpTooltipComponent.vue'

const emit = defineEmits(['input', 'change'])
const props = withDefaults(defineProps<{
    value?: string | number,
    name: string,
    errorName?: string,
    errors?: null | Record<string, string | string[]>,
    required: boolean,
    helpText?: string,
    class?: string,
    placeholder?: string,
    type: 'text' | 'number' | 'email' | 'password' | 'url',
    autocomplete?: string,
    maxlength?: number,
    min?: string | number,
    max?: string | number,
}>(), {})

const value = ref<string | number>(props.value ?? '')

watch(() => props.value, (newVal) => {
    value.value = newVal ?? ''
})

watch(value, (newVal) => {
    emit('input', newVal)
})

function onInput(event: Event) {
    const target = event.target as HTMLInputElement
    value.value = target.value
    emit('input', target.value)
}

function onChange(event: Event) {
    const target = event.target as HTMLInputElement
    value.value = target.value
    emit('change', target.value)
}

</script>

<template>
    <div>
        <div class="mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-700">
            <label :for="props.name" class="mb-2 block text-sm"><slot/>{{ props.name }}</label>
            <HelpTooltipComponent v-if="props.helpText" :text="props.helpText" />
            <code v-if="props.required" class="text-red-600">*</code>
        </div>
        <input :type="props.type"
               class="w-full rounded-xl border px-4 py-3 text-sm"
               :name="props.name"
               :placeholder="props.placeholder || props.name"
               :value="value"
               :autocomplete="autocomplete"
               :maxlength="maxlength"
               :min="min"
               :max="max"
               @input="onInput"
               @change="onChange"/>

        <div class="text-red-700 text-sm mt-2" v-if="props.errors && props.errors[props.errorName]">
            {{ props.errors[props.errorName][0] }}
        </div>
    </div>
</template>
