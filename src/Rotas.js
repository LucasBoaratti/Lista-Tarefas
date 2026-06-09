import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";

// Rotas do site
const rotas = [
    {
        path: "/",
        component: Home,
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes: rotas,
});