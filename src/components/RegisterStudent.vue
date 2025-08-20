<template>
  <BaseCard title="Register Student">
    <v-form @submit.prevent="registerStudent">
      <v-text-field v-model="name" label="Name" required />
      <v-text-field v-model="email" label="Email" required type="email" />
      <v-text-field v-model="ra" label="RA" required />
      <v-text-field v-model="cpf" label="CPF" required />
      <v-text-field v-model="senha" label="Password" required type="password" />
        <v-row class="mt-2">
          <v-col>
            <v-btn color="secondary" block @click="$router.push('/students')">Cancelar</v-btn>
          </v-col>
          <v-col>
            <v-btn type="submit" color="primary" block>Salvar</v-btn>
          </v-col>
        </v-row>
    </v-form>
    <v-btn color="secondary" class="mt-2" block @click="$router.push('/login')">Go to Login</v-btn>
    <v-btn color="secondary" class="mt-2" block @click="$router.push('/students')">Go to Student List</v-btn>
    <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
    <v-alert v-if="success" type="success" class="mt-2">Student registered successfully!</v-alert>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import BaseCard from './BaseCard.vue';

const name = ref('');
const email = ref('');
const ra = ref('');
const cpf = ref('');
const senha = ref('');
const error = ref('');
const success = ref(false);

const registerStudent = async () => {
  error.value = '';
  success.value = false;
  try {
    await axios.post('http://localhost:3000/api/students', {
      name: name.value,
      email: email.value,
      ra: ra.value,
      cpf: cpf.value,
      senha: senha.value
    });
    success.value = true;
    name.value = email.value = ra.value = cpf.value = senha.value = '';
  } catch (err) {
    error.value = err.response?.data?.error || 'Registration failed.';
  }
};
</script>
