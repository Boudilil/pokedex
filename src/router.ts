import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";
import NotFoundPage from "./pages/NotFoundPage.vue";
import PokemonPage from "./pages/PokemonPage.vue";
import TeamPage from "./pages/TeamPage.vue";


export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: HomePage },
    { path: "/pokemon/:name", component: PokemonPage },
    { path: "/:pathMatch(.*)*", component: NotFoundPage },
    { path: "/equipe", component: TeamPage },
  ],
});
