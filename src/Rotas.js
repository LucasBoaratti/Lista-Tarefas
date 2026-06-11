import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import CriarTarefa from "./pages/CriarTarefa.vue";
import EditarTarefa from "./pages/EditarTarefa.vue";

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
    {
        path: "/editarTarefa/:id",
        component: EditarTarefa,
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes: rotas,
});