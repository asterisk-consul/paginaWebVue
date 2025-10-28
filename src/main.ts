import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { MotionPlugin } from "@vueuse/motion";
import router from "./router";
import { useTheme } from "./composables/useTheme";

const app = createApp(App);

const { initTheme } = useTheme();
initTheme();
app.use(router);
app.use(MotionPlugin);
app.mount("#app");
