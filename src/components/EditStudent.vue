<template>
  <v-card class="mx-auto my-12" max-width="400">
    <v-img src="/src/assets/logo.png" max-width="120" class="mx-auto mb-2" />
    <div class="text-center mb-2" style="font-weight: bold;">Expanding the horizons of knowledge.</div>
    <v-card-title>Edit Student</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="updateStudent">
        <v-text-field v-model="name" label="Name" required />
        <v-text-field v-model="email" label="Email" required type="email" />
        <v-text-field v-model="ra" label="RA" disabled />
        <v-text-field v-model="cpf" label="CPF" disabled />
          <v-row class="mt-2">
            <v-col>
              <v-btn color="secondary" block @click="$router.push('/students')">Cancelar</v-btn>
            </v-col>
            <v-col>
              <v-btn type="submit" color="primary" block>Salvar</v-btn>
            </v-col>
          </v-row>
      </v-form>
      <v-btn color="secondary" class="mt-2" block @click="$router.push('/students')">Go to Student List</v-btn>
      <v-btn color="secondary" class="mt-2" block @click="$router.push('/login')">Go to Login</v-btn>
      <v-btn color="secondary" class="mt-2" block @click="$router.push('/')">Go to Register</v-btn>
      <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
      <v-alert v-if="success" type="success" class="mt-2">Student updated successfully!</v-alert>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const id = route.params.id;
const name = ref('');
const email = ref('');
const ra = ref('');
const cpf = ref('');
const error = ref('');
const success = ref(false);

const fetchStudent = async () => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`http://localhost:3000/api/students/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const student = res.data.data;
    name.value = student.name;
    email.value = student.email;
    ra.value = student.ra;
    cpf.value = student.cpf;
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to fetch student.';
  }
};

const updateStudent = async () => {
  error.value = '';
  success.value = false;
  try {
    const token = localStorage.getItem('token');
    await axios.put(`http://localhost:3000/api/students/${id}`, {
      name: name.value,
      email: email.value
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    success.value = true;
    setTimeout(() => router.push('/students'), 1000);
  } catch (err) {
    error.value = err.response?.data?.error || 'Update failed.';
  }
};

onMounted(fetchStudent);
</script>
