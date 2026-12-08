import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import "./style.css";
import { createPinia } from "pinia";

console.log(import.meta.env.VITE_API_URL);

createApp(App).use(createPinia()).use(router).mount("#app");
