import { createRouter, createWebHistory } from 'vue-router';
import RegisterStudent from './components/RegisterStudent.vue';
import Login from './components/Login.vue';
import StudentList from './components/StudentList.vue';
import EditStudent from './components/EditStudent.vue';

const routes = [
  { path: '/', component: RegisterStudent },
  { path: '/login', component: Login },
  { path: '/students', component: StudentList },
  { path: '/students/:id/edit', component: EditStudent }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
