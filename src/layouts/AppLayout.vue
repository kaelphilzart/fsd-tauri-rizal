<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import {
  Info,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Settings,
} from "lucide-vue-next";
import { useAuth } from "@/composables/useAuth";
import { getInitials } from "@/composables/useInitials";

const route = useRoute();
const router = useRouter();
const { isAuthenticated, user, logout } = useAuth();
const sidebarOpen = ref(false);

const navigation = computed(() => {
  if (!isAuthenticated.value) {
    return [
      { label: "Settings", to: "/settings", icon: Settings },
      { label: "Sign in", to: "/login", icon: LogIn },
    ];
  }

  return [
    { label: "Dashboard", to: "/", icon: LayoutDashboard },
    { label: "Settings", to: "/settings", icon: Settings },
    { label: "About", to: "/about", icon: Info },
  ];
});

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    dashboard: "Dashboard",
    login: "Sign in",
    settings: "Settings",
    about: "About",
  };

  return (typeof route.name === "string" && titles[route.name]) || "Workspace";
});

async function signOut(): Promise<void> {
  await logout();
  sidebarOpen.value = false;
  await router.replace("/login");
}
</script>

<template>
  <div class="workspace">
    <aside class="sidebar" :class="{ 'sidebar--open': sidebarOpen }">
      <RouterLink class="brand" to="/" @click="sidebarOpen = false">
        <span class="brand-mark" aria-hidden="true">F</span>
        <span class="brand-copy">
          <strong>FSD Monitor</strong>
          <small>System workspace</small>
        </span>
      </RouterLink>

      <p class="sidebar-label">Workspace</p>
      <nav class="sidebar-nav" aria-label="Main navigation">
        <RouterLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="sidebar-link"
          :class="{ 'sidebar-link--active': route.path === item.to }"
          :aria-current="route.path === item.to ? 'page' : undefined"
          @click="sidebarOpen = false"
        >
          <component :is="item.icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <div class="sidebar-profile">
          <span class="profile-avatar">
            {{ getInitials(user?.name) }}
          </span>
          <span class="profile-details">
            <strong>{{ user?.name || "Guest" }}</strong>
            <small>{{ user?.email || (isAuthenticated ? "Signed in" : "Not signed in") }}</small>
          </span>
          <button
            v-if="isAuthenticated"
            class="logout-button"
            type="button"
            aria-label="Log out"
            title="Log out"
            @click="signOut"
          >
            <LogOut aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>

    <button
      v-if="sidebarOpen"
      class="sidebar-scrim"
      type="button"
      aria-label="Close navigation"
      @click="sidebarOpen = false"
    />

    <div class="main-panel">
      <header class="topbar">
        <div class="topbar-start">
          <button
            class="menu-toggle"
            type="button"
            aria-label="Open navigation"
            :aria-expanded="sidebarOpen"
            @click="sidebarOpen = !sidebarOpen"
          >
            <Menu aria-hidden="true" />
          </button>
          <div class="breadcrumbs">
            <span>Workspace</span>
            <span class="breadcrumb-divider" aria-hidden="true">/</span>
            <strong>{{ pageTitle }}</strong>
          </div>
        </div>
        <div class="topbar-meta">
          <span class="connection-dot" aria-hidden="true" />
          <span>{{ isAuthenticated ? "Signed in" : "Sign in to continue" }}</span>
        </div>
      </header>

      <main class="page-content">
        <slot />
      </main>

      <footer class="app-footer">
        <span>FSD Monitor</span>
        <span>System monitoring workspace</span>
      </footer>
    </div>
  </div>
</template>
