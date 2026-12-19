<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute } from "vue-router";
import AppLayout from "./layouts/AppLayout.vue";
import { Toaster } from "./components/ui/sonner";

const route = useRoute();
const isStandalonePage = computed(
  () => route.name === "login" || route.name === "settings",
);
</script>

<template>
  <RouterView v-if="isStandalonePage" />
  <AppLayout v-else>
    <RouterView />
  </AppLayout>
  <Toaster position="top-right" />
</template>