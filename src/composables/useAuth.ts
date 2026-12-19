import { computed, ref } from "vue";
import type { LoginPayload, UserProfile } from "../types";
import { authService } from "../services/auth";
import { storage } from "../services/storage";

const token = ref<string | null>(storage.getToken());
const user = ref<UserProfile | null>(null);
const loading = ref(false);

export function useAuth() {
  const isAuthenticated = computed(() => Boolean(token.value));

  async function login(payload: LoginPayload): Promise<void> {
    loading.value = true;
    try {
      const res = await authService.login(payload);
      storage.setToken(res.token);
      token.value = res.token;
      user.value = res.user ?? null;
    } finally {
      loading.value = false;
    }
  }

  function clearSession(): void {
    storage.clearToken();
    token.value = null;
    user.value = null;
  }

  async function logout(): Promise<void> {
    loading.value = true;
    try {
      if (token.value) {
        await authService.logout().catch(() => null);
      }
    } finally {
      clearSession();
      loading.value = false;
    }
  }

  return {
    token,
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    clearSession,
  };
}