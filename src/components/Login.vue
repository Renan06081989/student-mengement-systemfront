<template>
  <BaseCard title="Login">
    <v-form @submit.prevent="login">
      <v-text-field v-model="email" label="Email" required type="email" />
      <v-text-field v-model="senha" label="Password" required type="password" />
      <v-btn type="submit" color="primary" block>Login</v-btn>
    </v-form>
    <v-btn color="secondary" class="mt-2" block @click="$router.push('/')">Go to Register</v-btn>
    <v-btn color="secondary" class="mt-2" block @click="$router.push('/students')">Go to Student List</v-btn>
    <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import BaseCard from './BaseCard.vue';

const email = ref('');
const senha = ref('');
const error = ref('');
const router = useRouter();

const login = async () => {
  error.value = '';
  try {
    const res = await axios.post('http://localhost:3000/auth/login', {
      email: email.value,
      senha: senha.value
    });
    localStorage.setItem('token', res.data.token);
    router.push('/students');
  } catch (err) {
    error.value = err.response?.data?.error || 'Login failed.';
  }
};
</script>
