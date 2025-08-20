<template>
  <v-card class="mx-auto my-12" max-width="800">
    <v-img src="/src/assets/logo.png" max-width="120" class="mx-auto mb-2" />
    <div class="text-center mb-2" style="font-weight: bold;">Expanding the horizons of knowledge.</div>
    <v-card-title>Student List</v-card-title>
    <v-card-text>
      <v-btn color="secondary" class="ml-2" @click="$router.push('/')">Go to Register</v-btn>
      <v-btn color="secondary" class="ml-2" @click="$router.push('/login')">Go to Login</v-btn>
      <v-data-table :headers="headers" :items="students" class="mt-4">
        <template #item.name="{ item }">
          <div v-if="editingId === item.id">
            <v-text-field v-model="editName" label="Nome" dense />
          </div>
          <div v-else>{{ item.name }}</div>
        </template>
        <template #item.email="{ item }">
          <div v-if="editingId === item.id">
            <v-text-field v-model="editEmail" label="Email" dense />
          </div>
          <div v-else>{{ item.email }}</div>
        </template>
        <template #item.actions="{ item }">
          <div v-if="editingId === item.id">
            <v-btn color="primary" size="small" @click="saveEdit(item)">Salvar</v-btn>
            <v-btn color="secondary" size="small" class="ml-2" @click="cancelEdit">Cancelar</v-btn>
          </div>
          <div v-else>
            <v-btn color="primary" size="small" @click="editStudent(item)">Editar</v-btn>
            <v-btn color="error" size="small" class="ml-2" @click="deleteStudent(item.id)">Excluir</v-btn>
          </div>
        </template>
      </v-data-table>
      <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
    </v-card-text>
  </v-card>
</template>


<style scoped>

</style>
<script setup>
import { ref, onMounted } from 'vue';

import axios from 'axios';
import { useRouter } from 'vue-router';

const students = ref([]);
const error = ref('');
const headers = [
  { title: 'Name', value: 'name' },
  { title: 'Email', value: 'email' },
  { title: 'RA', value: 'ra' },
  { title: 'CPF', value: 'cpf' },
  { title: 'Actions', value: 'actions', sortable: false }
];
const router = useRouter();

const fetchStudents = async () => {
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:3000/api/students', {
      headers: { Authorization: `Bearer ${token}` }
    });
    students.value = res.data.data;
  } catch (err) {
    const msg = err.response?.data?.error || 'Failed to fetch students.';
    if (msg.toLowerCase().includes('token')) {
      error.value = 'Faça login para visualizar os alunos.';
      setTimeout(() => router.push('/login'), 1500);
    } else {
      error.value = msg;
    }
  }
};

const editingId = ref(null);
const editName = ref('');
const editEmail = ref('');

const editStudent = (student) => {
  editingId.value = student.id;
  editName.value = student.name;
  editEmail.value = student.email;
};

const cancelEdit = () => {
  editingId.value = null;
  editName.value = '';
  editEmail.value = '';
};

const saveEdit = async (student) => {
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    await axios.put(`http://localhost:3000/api/students/${student.id}`, {
      name: editName.value,
      email: editEmail.value
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    editingId.value = null;
    fetchStudents();
  } catch (err) {
    error.value = err.response?.data?.error || 'Update failed.';
  }
};

const deleteStudent = async (id) => {
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:3000/api/students/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchStudents();
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to delete student.';
  }
};

onMounted(fetchStudents);
</script>
