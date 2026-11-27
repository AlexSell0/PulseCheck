import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "@/App.vue";
import router from "@/router";
import i18n from "@/plugins/i18n";
import VclickOutside from "@/directives/VclickOutside.js";
import "../css/app.css";

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(i18n);
app.directive("clickOutside", VclickOutside);
app.mount("#app");
