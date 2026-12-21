<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import { ArrowLeft } from "lucide-vue-next";
import { DEFAULT_API_BASE_URL } from "../config/env";
import { useAuth } from "../composables/useAuth";
import { monitoringService } from "../services/monitoring";
import { storage } from "../services/storage";
import type { ApiError } from "../types";

const apiUrl = ref(storage.getBaseUrl());
const { isAuthenticated } = useAuth();
const backTo = computed(() => isAuthenticated.value ? "/" : "/login");
const backLabel = computed(() =>
  isAuthenticated.value ? "Back to dashboard" : "Back to sign in",
);
const saving = ref(false);
const testing = ref(false);
const statusMessage = ref("");
const statusError = ref(false);

function normalizedUrl(): string {
  const parsed = new URL(apiUrl.value.trim());
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("URL harus menggunakan protokol HTTP atau HTTPS.");
  }
  return parsed.toString().replace(/\/+$/, "");
}

function showError(message: string): void {
  statusMessage.value = message;
  statusError.value = true;
}

async function saveSettings(): Promise<void> {
  statusMessage.value = "";
  let url: string;
  try {
    url = normalizedUrl();
  } catch (error) {
    showError(error instanceof Error ? error.message : "URL API tidak valid.");
    return;
  }

  saving.value = true;
  try {
    storage.setBaseUrl(url);
    apiUrl.value = url;
    statusMessage.value = "API base URL berhasil disimpan di perangkat ini.";
    statusError.value = false;
  } finally {
    saving.value = false;
  }
}

async function testConnection(): Promise<void> {
  statusMessage.value = "";
  let url: string;
  try {
    url = normalizedUrl();
  } catch (error) {
    showError(error instanceof Error ? error.message : "URL API tidak valid.");
    return;
  }

  testing.value = true;
  try {
    const response = await monitoringService.ping(url);
    if (response.ok === false) {
      showError(response.message || "API merespons, tetapi statusnya tidak sehat.");
      return;
    }
    statusMessage.value = response.message || "Koneksi ke monitoring API berhasil.";
    statusError.value = false;
  } catch (error) {
    const apiError = error as ApiError;
    showError(apiError.message || "Tidak dapat terhubung ke monitoring API.");
  } finally {
    testing.value = false;
  }
}

function resetUrl(): void {
  apiUrl.value = DEFAULT_API_BASE_URL;
  statusMessage.value = "";
}
</script>

<template>
  <div class="standalone-settings">
    <header class="standalone-settings-header">
      <RouterLink :to="backTo" class="back-link">
        <ArrowLeft aria-hidden="true" />
        <span>{{ backLabel }}</span>
      </RouterLink>

      <div class="settings-brand">
        <span class="settings-brand-mark" aria-hidden="true">F</span>
        <span>FSD Monitor</span>
      </div>
    </header>

    <main class="settings-content">
      <div class="page-heading">
        <div>
          <p class="eyebrow">Workspace preferences</p>
          <h1>Settings</h1>
          <p>Atur koneksi aplikasi ke layanan monitoring.</p>
        </div>
      </div>

      <article class="settings-card">
        <h2>Monitoring API</h2>
        <p>
          Base URL digunakan untuk login, mengambil metrik, dan menguji koneksi.
          Pengaturan disimpan secara lokal pada perangkat ini.
        </p>

        <label class="field-label" for="api-url">API base URL</label>
        <input
          id="api-url"
          v-model="apiUrl"
          class="text-input"
          type="url"
          inputmode="url"
          placeholder="http://127.0.0.1:8000"
          autocomplete="url"
        />
        <p class="field-help">
          Bisa isi alamat server atau alamat yang diakhiri /api; endpoint tidak akan terduplikasi.
        </p>

        <div class="settings-actions">
          <button
            type="button"
            class="primary-button"
            :disabled="saving"
            @click="saveSettings"
          >
            {{ saving ? "Saving..." : "Save URL" }}
          </button>
          <button
            type="button"
            class="secondary-button"
            :disabled="testing"
            @click="testConnection"
          >
            {{ testing ? "Testing..." : "Test connection" }}
          </button>
          <button type="button" class="secondary-button" @click="resetUrl">
            Restore default
          </button>
        </div>

        <div
          v-if="statusMessage"
          class="status-banner settings-status"
          :class="{ 'status-banner--success': !statusError }"
          role="status"
        >
          {{ statusMessage }}
        </div>
      </article>
    </main>
  </div>
</template>
