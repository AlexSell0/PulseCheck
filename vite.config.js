import { defineConfig, loadEnv } from "vite";
import laravel from "laravel-vite-plugin";
import { bunny } from "laravel-vite-plugin/fonts";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";

export default defineConfig(({ mode }) => {
    // читаем .env из корня проекта
    const env = loadEnv(mode, process.cwd());

    const viteOrigin = env.VITE_DEV_SERVER_ORIGIN;   // http://localhost:5180
    const appOrigin = env.FRONTEND_URL;             // http://localhost:8080
    const backendHost = env.APP_URL                 // http://localhost:8080
        ?.replace(/^https?:\/\//, "")               // -> localhost:8080
        ?.replace(/\/$/, "") ?? "localhost:8080";
    const backendInternal = env.BACKEND_INTERNAL_HOST ?? "nginx:80"; // для proxy изнутри контейнера

    return {
        server: {
            host: "0.0.0.0",
            origin: viteOrigin,
            port: Number(env.VITE_DEV_SERVER_PORT ?? 5180),
            cors: { origin: appOrigin },
            hmr: { host: env.VITE_HMR_HOST ?? "localhost" },
            watch: {
                ignored: ["**/storage/framework/views/**"],
            },
            proxy: {
                "/api": `http://${backendInternal}`,
                "/sanctum": `http://${backendInternal}`,
            },
        },
        plugins: [
            vue(),
            laravel({
                input: ["resources/css/app.css", "resources/js/app.ts"],
                refresh: true,
                fonts: [
                    bunny("Instrument Sans", {
                        weights: [400, 500, 600],
                    }),
                ],
            }),
            tailwindcss(),
        ],
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "./resources/js"),
            },
        },
    };
});
