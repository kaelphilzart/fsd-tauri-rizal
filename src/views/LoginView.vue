<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth";
import type { ApiError } from "../types";

const router = useRouter();
const { login, loading } = useAuth();
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const errorMessage = ref<string | null>(null);

async function onSubmit(): Promise<void> {
  errorMessage.value = null;
  try {
    await login({ email: email.value.trim(), password: password.value });
    await router.replace("/");
  } catch (error) {
    const apiError = error as ApiError;
    errorMessage.value =
      apiError.message || "Login gagal. Periksa kredensial dan URL API.";
  }
}
</script>

<template>
  <section class="login-view">
    <div class="login-card">
      <p class="eyebrow">System monitoring</p>
      <h2>Sign in</h2>
      <p>Masuk untuk melihat dashboard dan metrik perangkat Anda.</p>

      <div v-if="errorMessage" class="status-banner login-error" role="alert">
        {{ errorMessage }}
      </div>

      <form class="login-form" @submit.prevent="onSubmit">
        <label class="login-field">
          <span class="field-label">Email address</span>
          <input
            v-model="email"
            class="text-input"
            type="email"
            required
            autocomplete="email"
            placeholder="name@company.com"
          />
        </label>

        <label class="login-field">
          <span class="field-label">Password</span>
          <span class="login-password-wrap">
            <input
              v-model="password"
              class="text-input"
              :type="showPassword ? 'text' : 'password'"
              required
              autocomplete="current-password"
              placeholder="Enter your password"
            />
            <button
              type="button"
              class="password-toggle"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? "Hide" : "Show" }}
            </button>
          </span>
        </label>

        <button
          type="submit"
          class="primary-button login-submit"
          :disabled="loading"
        >
          {{ loading ? "Signing in..." : "Sign in" }}
        </button>
      </form>

      <div class="login-foot-links">
        Set API URL from <RouterLink to="/settings">Settings</RouterLink>
      </div>
    </div>
  </section>
</template>
