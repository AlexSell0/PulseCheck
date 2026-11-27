interface ClickOutsideElement extends HTMLElement {
    clickOutside?: (event: MouseEvent) => void;
}

export default {
    mounted(element: ClickOutsideElement, { value }, ref = false) {
        element.clickOutside = function (event: MouseEvent) {
            if (
                element.clickOutside !== event.target &&
                !element.contains(event.target) &&
                ref !== event.target
            ) {
                value(event);
            }
        };

        document.body.addEventListener("click", element.clickOutside);
    },

    unmounted(element, { value }) {
        document.body.removeEventListener("click", element.clickOutside);
    },
};
