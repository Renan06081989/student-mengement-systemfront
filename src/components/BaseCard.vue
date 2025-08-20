<template>
  <v-card class="mx-auto my-4" max-width="400">
    <v-img v-if="showLogo" src="/src/assets/logo.png" max-width="120" class="mx-auto mb-2" />
    <div v-if="showSlogan" class="text-center mb-2" style="font-weight: bold;">Expanding the horizons of knowledge.</div>
    <v-card-title>{{ title }}</v-card-title>
    <v-card-text>
      <slot />
    </v-card-text>
  </v-card>
</template>

<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  title: { type: String, default: '' },
  showLogo: { type: Boolean, default: true },
  showSlogan: { type: Boolean, default: true }
});
</script>
