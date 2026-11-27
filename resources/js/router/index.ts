import { createRouter, createWebHistory } from "vue-router";

const projectRoutes = [
    {
        path: "",
        name: "home",
        component: () => import("@/pages/Dashboard.vue"),
    },
    {
        path: "/incidents",
        name: "incidents",
        component: () => import("@/pages/Incidents.vue"),
    },
    {
        path: "/monitor-details",
        name: "monitor-details",
        component: () => import("@/pages/MonitorDetails.vue"),
    },
    {
        path: "/monitors",
        name: "monitors",
        component: () => import("@/pages/Monitors.vue"),
    },
    {
        path: "/public-status",
        name: "public-status",
        component: () => import("@/pages/PublicStatus.vue"),
    },
    {
        path: "/settings",
        name: "settings",
        component: () => import("@/pages/Settings.vue"),
    },
    {
        path: "/status-pages",
        name: "status-pages",
        component: () => import("@/pages/StatusPages.vue"),
    },

    {
        path: "/login",
        name: "login",
        component: () => import("@/pages/auth/Login.vue"),
    },
    {
        path: "/register",
        name: "register",
        component: () => import("@/pages/auth/Register.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.VITE_BASE_URL || '/'),
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    },
    routes: projectRoutes
})

export default router
