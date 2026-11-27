import { defineComponent, h } from "vue";
import { createRouter, createWebHistory } from "vue-router";

const HomePage = defineComponent({
    name: "HomePage",
    render: () => h("p", "Hello World!"),
});

export default createRouter({
    history: createWebHistory(),
    routes: [{ path: "/", name: "home", component: HomePage }],
});
