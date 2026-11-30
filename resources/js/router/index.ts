import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const projectRoutes = [
    {
        path: "",
        name: "home",
        component: () => import("@/pages/Dashboard.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/incidents",
        name: "incidents",
        component: () => import("@/pages/Incidents.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/monitor-details",
        name: "monitor-details",
        component: () => import("@/pages/MonitorDetails.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/monitors",
        name: "monitors",
        component: () => import("@/pages/Monitors.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/public-status",
        name: "public-status",
        component: () => import("@/pages/PublicStatus.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/settings",
        name: "settings",
        component: () => import("@/pages/Settings.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/status-pages",
        name: "status-pages",
        component: () => import("@/pages/StatusPages.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/pages/auth/Login.vue"),
        meta: { guestOnly: true },
    },
    {
        path: "/register",
        name: "register",
        component: () => import("@/pages/auth/Register.vue"),
        meta: { guestOnly: true },
    },
    {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        component: () => import("@/pages/NotFound.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.VITE_BASE_URL || "/"),
    scrollBehavior() {
        return { top: 0 };
    },
    routes: projectRoutes,
});

router.beforeEach(async (to) => {
    const auth = useAuthStore();

    // один раз за загрузку страницы проверяем сессию: F5 не сбрасывает вход
    if (!auth.isReady) {
        await auth.fetchUser();
    }

    // защищённые страницы — только для вошедших
    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return { name: "login", query: { redirect: to.fullPath } };
    }

    // login/register не показываем тому, кто уже вошёл
    if (to.meta.guestOnly && auth.isAuthenticated) {
        return { name: "home" };
    }
});

export default router;
