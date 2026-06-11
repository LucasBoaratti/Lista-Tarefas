import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import CriarTarefa from "./components/CriarTarefa.vue";

// Rotas do site
const rotas = [
    {
        path: "/",
        component: Home,
    },
    {
        path: "/criarTarefa",
        component: CriarTarefa,
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes: rotas,
});