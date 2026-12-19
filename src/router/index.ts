import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "../composables/useAuth";
import { setUnauthorizedHandler } from "../services/http";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login", component: () => import("../views/LoginView.vue"), meta: { guestOnly: true } },
    { path: "/", name: "dashboard", component: () => import("../views/DashboardView.vue"), meta: { requiresAuth: true } },
    { path: "/settings", name: "settings", component: () => import("../views/SettingView.vue") },
    { path: "/about", name: "about", component: () => import("../views/AboutView.vue"), meta: { requiresAuth: true } },
  ],
});

setUnauthorizedHandler(() => {
  const { clearSession } = useAuth();
  clearSession();
  if (router.currentRoute.value.path !== "/login") {
    void router.replace("/login");
  }
});

router.beforeEach((to) => {
  const { isAuthenticated } = useAuth();
  if (to.meta.requiresAuth && !isAuthenticated.value) return "/login";
  if (to.meta.guestOnly && isAuthenticated.value) return "/";
  return true;
});

export default router;