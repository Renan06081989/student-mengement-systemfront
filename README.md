# Student Management System - Frontend

Interface web para cadastro, autenticação e gerenciamento de alunos, desenvolvida em Vue.js e Vuetify.

## 🚀 Funcionalidades

- Cadastro de alunos
- Listagem de alunos
- Edição inline de nome e e-mail
- Exclusão de alunos com confirmação
- Autenticação via JWT
- Login e logout
- Navegação entre telas (cadastro, login, lista)
- Feedback visual (alertas de sucesso/erro)

## 💻 Tecnologias

- Vue.js 3 (Vite)
- Vuetify
- Axios
- Vue Router

## ⚙️ Instalação

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse a aplicação em:
   [http://localhost:5173](http://localhost:5173)

## 🌐 Integração com Backend

A aplicação consome a API Node.js disponível em:
[http://localhost:3000](http://localhost:3000)

Certifique-se de que o backend esteja rodando antes de usar o frontend.

## 📝 Telas e Navegação

- **Cadastro de Aluno:** Formulário para inserir nome, e-mail, RA, CPF e senha.
- **Login:** Autenticação do usuário e armazenamento do token JWT.
- **Lista de Alunos:** Tabela com alunos cadastrados, edição inline, exclusão e navegação.

## 🔒 Autenticação

- O token JWT é salvo no `localStorage` após login.
- A única operação que nao exigirá o token é o cadastro do aluno, uma vez que ele for feito o usuário conseguirá realizar as demais operaçoes pois o token é válido por 1 hora.
- Todas as operações de alunos exigem o token no header Authorization.
- Logout pode ser feito limpando o token ou fechando o navegador.

## 📦 Estrutura de Pastas

```
student-management-systemfront/
├── src/
│   ├── components/
│   │   ├── RegisterStudent.vue
│   │   ├── Login.vue
│   │   ├── StudentList.vue
│   │   └── ...
│   ├── assets/
│   ├── App.vue
│   ├── main.js
│   └── router.js
├── public/
├── package.json
└── README.md
```

## 📹 Vídeo Demonstrativo

[https://youtu.be/4Wp_9cKqXKs](https://youtu.be/4Wp_9cKqXKs)

---

Para dúvidas ou sugestões, entre em contato!
