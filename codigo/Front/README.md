# Sistema de Matrículas — Front-end (React + Vite)

Front-end do **Sistema de Matrículas** (DIAW · Laboratório 03), que consome a API Spring Boot
descrita em [`docs/API.md`](../../docs/API.md). Base URL local: `http://localhost:8080`.

## 🚀 Executando

```bash
cd codigo/Front
npm install
npm run dev          # http://localhost:5173
npm run build        # build de produção em dist/
```

Opcionalmente, suba back-end + front-end juntos:

```bash
npm run dev:all             # macOS / Linux
npm run dev:all:windows     # Windows
```

Para apontar para outra API, defina `VITE_API_URL` (veja `.env.example`).

## 👤 Usuários de teste (seed)

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Secretaria | `secretaria@pucminas.br` | `123456` |
| Professor | `professor@pucminas.br` | `123456` |
| Aluno | `aluno@pucminas.br` | `123456` |
| Admin | `admin@pucminas.br` | `123456` |

## 🧭 Rotas

| Rota | Página | Perfil |
| --- | --- | --- |
| `/login` | Login | público |
| `/register` | Cadastro de aluno | público |
| `/recuperar-senha` | Recuperação de senha (informativa) | público |
| `/` | Redireciona por perfil | autenticado |
| `/aluno` | Painel do aluno | ALUNO |
| `/aluno/matricula` | Nova matrícula (4 obrigatórias + 2 optativas) | ALUNO |
| `/aluno/minhas-matriculas` | Matrículas e cancelamento | ALUNO |
| `/aluno/historico` | Histórico e notas | ALUNO |
| `/aluno/perfil` | Perfil do aluno | ALUNO |
| `/professor` | Painel do professor | PROFESSOR |
| `/professor/disciplinas` | Minhas disciplinas | PROFESSOR |
| `/professor/disciplinas/:id/alunos` | Alunos e lançamento de notas | PROFESSOR |
| `/professor/perfil` | Perfil do professor | PROFESSOR |
| `/secretaria` | Painel da secretaria | SECRETARIA / ADMIN |
| `/secretaria/alunos` | CRUD de alunos | SECRETARIA / ADMIN |
| `/secretaria/cursos` | CRUD de cursos | SECRETARIA / ADMIN |
| `/secretaria/disciplinas` | CRUD de disciplinas | SECRETARIA / ADMIN |
| `/secretaria/periodos` | CRUD e abrir/fechar períodos | SECRETARIA / ADMIN |
| `/secretaria/professores` | CRUD de professores | SECRETARIA / ADMIN |
| `/secretaria/relatorios` | Relatórios acadêmicos | SECRETARIA / ADMIN |
| `/secretaria/perfil` | Perfil da secretaria | SECRETARIA / ADMIN |
| `/403` `/404` `/erro` | Páginas compartilhadas | — |

## 🗂️ Estrutura

```text
src/
├── components/
│   ├── aluno/         # cards, lista, formulário de matrícula, histórico
│   ├── professor/     # cards, filtros, lista de alunos com notas
│   ├── secretaria/    # formulários e tabelas dos CRUDs + relatórios
│   ├── shared/        # Button, Input, Select, Table, Modal, Alert, etc.
│   ├── layout/        # AuthLayout e DashboardLayout
│   └── auth/          # LoginForm, RegisterForm, ProtectedRoute, RoleGuard
├── config/            # URL da API
├── context/           # Auth, Notification e Periodo
├── dto/               # normalização de payloads
├── hooks/             # useApi, useAuth, useCursos, useDisciplinas, ...
├── pages/             # auth, aluno, professor, secretaria e shared
├── routes/            # AppRoutes + rotas por perfil
├── services/          # um serviço por grupo de endpoints da API
├── utils/             # constantes, datas, formatação, validação e helpers
├── App.jsx            # providers + rotas
├── App.css            # layout, sidebar, topbar, páginas
├── index.css          # design system (tokens, botões, forms, tabelas...)
└── main.jsx           # BrowserRouter + React root
```

## 🔐 Autenticação

- `POST /api/auth/login` guarda `token` e `usuario` no `localStorage`.
- Ao abrir o app, `GET /api/auth/me` revalida a sessão.
- `httpClient.requisicao()` adiciona `Authorization: Bearer <token>` automaticamente.
- `ProtectedRoute` exige autenticação; `RoleGuard` restringe por perfil.
- Erros da API (`{ "mensagem": "..." }`) são exibidos em alertas e toasts.

## 🎨 Tecnologias

React 19, Vite 8, react-router-dom 7, CSS puro (sem UI framework) e `fetch` nativo.
