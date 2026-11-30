import type { Directive } from 'vue';

interface ClickOutsideElement extends HTMLElement {
    _clickOutside?: (event: MouseEvent) => void;
}

interface ClickOutsideOptions {
    handler: (event: MouseEvent) => void;
    exclude?: (HTMLElement | null)[];
}

const VclickOutside: Directive<ClickOutsideElement, ClickOutsideOptions> = {
    mounted(element, binding) {
        element._clickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            // клик внутри самого меню — игнорируем
            if (element === target || element.contains(target)) return;

            // клик по исключённым элементам (кнопка-триггер) — игнорируем
            const isExcluded = binding.value.exclude?.some((el) => el?.contains(target)) ?? false;
            if (isExcluded) return;

            binding.value.handler(event);
        };

        document.addEventListener('click', element._clickOutside);
    },

    unmounted(element) {
        if (element._clickOutside) {
            document.removeEventListener('click', element._clickOutside);
        }
    },
};

export default VclickOutside;
