# Sistema de Matrículas — Front-end (React + Vite)

SPA do **Sistema de Matrículas** (DIAW · Laboratório 03), que consome a API Spring Boot
descrita em [`docs/API.md`](../../docs/API.md). Base URL local: `http://localhost:8080`
(configurável por `VITE_API_URL`).

| Item | Valor |
| --- | --- |
| React | 19 |
| Build/dev server | Vite 8 (`@vitejs/plugin-react`) |
| Rotas | react-router-dom 7 |
| Estilo | CSS puro (`index.css` = design system, `App.css` = layout) |
| HTTP | `fetch` nativo encapsulado em `src/services/httpClient.js` |
| Lint | Oxlint (`npm run lint`) |
| Porta local | `http://localhost:5173` |

## 🚀 Executando

```bash
cd codigo/Front
npm install
npm run dev          # http://localhost:5173
npm run build        # build de produção em dist/
npm run preview      # pré-visualiza o build
npm run lint         # oxlint
```

Opcionalmente, suba back-end + front-end juntos (requer o `mvnw` do back-end):

```bash
npm run dev:all             # macOS / Linux
npm run dev:all:windows     # Windows
```

Para apontar para outra API, crie `.env` com `VITE_API_URL` (veja `.env.example`). Sem essa
variável o front usa `http://localhost:8080`.

> O Vite embute `VITE_API_URL` no bundle durante o build — ao mudá-la, refaça o build/deploy.

## 👤 Usuários de teste (seed)

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Secretaria | `secretaria@pucminas.br` | `123456` |
| Professor | `professor@pucminas.br` | `123456` |
| Aluno | `aluno@pucminas.br` | `123456` |
| Admin | `admin@pucminas.br` | `123456` |

Alunos extras (`aluno2@` … `aluno6@pucminas.br`) já vêm matriculados nas obrigatórias.

## 🧭 Rotas

| Rota | Página | Perfil |
| --- | --- | --- |
| `/login` | Login | público |
| `/register` | Cadastro de aluno | público |
| `/recuperar-senha` | Recuperação de senha (informativa) | público |
| `/` | Redireciona por perfil (`ROTAS_POR_TIPO`) | autenticado |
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
│   ├── aluno/         # cards, lista, formulário de matrícula, histórico, perfil
│   ├── professor/     # cards, filtros, lista de alunos com notas
│   ├── secretaria/    # formulários e tabelas dos CRUDs + relatórios
│   ├── shared/        # Button, Input, Select, Table, Modal, Alert, Pagination, ...
│   ├── layout/        # AuthLayout e DashboardLayout
│   └── auth/          # LoginForm, RegisterForm, ProtectedRoute, RoleGuard
├── config/            # apiConfig (BASE_URL da API)
├── context/           # Auth, Notification (toasts) e Periodo
├── dto/               # normalização de payloads
├── hooks/             # useApi, useAuth, useCursos, useDisciplinas, useMatriculas,
│                      # usePeriodoMatricula, useUsuarios
├── pages/             # auth, aluno, professor, secretaria e shared
├── routes/            # AppRoutes + authRoutes, privateRoutes e rotas por perfil
├── services/          # httpClient + um serviço por grupo de endpoints
├── utils/             # constantes, datas, formatação, validação e helpers
├── App.jsx            # providers + rotas
├── App.css            # layout, sidebar, topbar, páginas
├── index.css          # design system (tokens, botões, forms, tabelas...)
└── main.jsx           # BrowserRouter + React root
```

### Serviços (`src/services`)

`httpClient` (base), `authService`, `alunoService`, `professorService`, `cursoService`,
`disciplinaService`, `matriculaService`, `periodoService`, `relatorioService`,
`dashboardService`, `notificacaoService`, `statusService` — todos reexportados por `index.js`.

## 🔐 Autenticação

- `POST /api/auth/login` guarda `token` e `usuario` no `localStorage`
  (chaves `matrics.token` e `matrics.usuario`).
- Ao abrir o app, `GET /api/auth/me` revalida a sessão.
- `httpClient.requisicao()` adiciona `Authorization: Bearer <token>` automaticamente e
  lança `ApiError` (status + corpo) quando a resposta não é 2xx.
- `ProtectedRoute` exige autenticação; `RoleGuard` restringe por perfil
  (`ALUNO`, `PROFESSOR`, `SECRETARIA`, `ADMIN`).
- Erros da API (`{ "mensagem": "..." }`) são exibidos em alertas e toasts
  (`NotificationContext`).
- A página `/erro` consulta `GET /api/status` para indicar se a API/MongoDB estão fora do ar.

## 🎨 Tecnologias

React 19, Vite 8, react-router-dom 7, CSS puro (sem UI framework), `fetch` nativo e Oxlint.

> O README principal do projeto (visão geral, histórias de usuário, arquitetura e execução
> completa) está em [`../../README.md`](../../README.md).
