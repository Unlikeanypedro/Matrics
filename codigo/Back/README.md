# Sistema de Matrículas — Back-end (Spring Boot + MongoDB) 🍃

API REST do **Sistema de Matrículas** (DIAW · Laboratório 03), responsável por currículo, matrículas, notas, períodos, relatórios e cobranças.

| Item | Valor |
| --- | --- |
| Linguagem | Java 17 (`java.version` no `pom.xml`) |
| Framework | Spring Boot 3.4.1 |
| Banco | MongoDB (local via Docker ou MongoDB Atlas) |
| Autenticação | JWT HS256 (implementação própria) + BCrypt |
| Build | Apache Maven (`./mvnw` incluído) |
| Porta local | `http://localhost:8080` |

O contrato completo da API está em [`docs/API.md`](../../docs/API.md) e o passo a passo de
execução em [`docs/EXECUCAO.md`](../../docs/EXECUCAO.md).

## 🚀 Executando

Pré-requisitos: Java 17+, Maven (ou o `./mvnw`) e MongoDB (local via Docker ou Atlas).

```bash
# na raiz do repositório: sobe o MongoDB local
docker compose up -d

# na pasta do back-end
cd codigo/Back
./mvnw spring-boot:run        # ou: mvn spring-boot:run
```

Ou gere o jar e execute:

```bash
./mvnw -DskipTests package
java -jar target/sistema-matriculas-0.0.1-SNAPSHOT.jar
```

Por padrão a API usa `mongodb://localhost:27017/sistema_matriculas`. Na primeira execução o
`DataSeeder` popula o banco (somente se ainda não houver usuários).

### Variáveis de ambiente

Todas opcionais — os padrões estão em `src/main/resources/application.yml`.

| Variável | Padrão |
| --- | --- |
| `MONGODB_URI` | `mongodb://localhost:27017/sistema_matriculas` |
| `JWT_SECRET` | `secret-key-matriculas-sistema-2026` |
| `JWT_EXPIRATION` | `86400000` (24 h, em ms) |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` |

## 👥 Usuários do seed

Senha de todos: `123456`.

| Perfil | E-mail |
| --- | --- |
| Secretaria | `secretaria@pucminas.br` |
| Professor | `professor@pucminas.br` |
| Aluno | `aluno@pucminas.br` |
| Admin | `admin@pucminas.br` |
| Alunos extras | `aluno2@pucminas.br` … `aluno6@pucminas.br` |

O seed cria 1 curso, o período `2026/2` aberto, 6 disciplinas (4 obrigatórias + 2 optativas)
e 5 alunos extras matriculados nas obrigatórias. O aluno principal começa sem matrículas.

## 🔐 Autenticação

- `POST /api/auth/login` → `{ token, usuario }`
- `POST /api/auth/register` → cria usuário `ALUNO` + perfil de aluno
- `GET /api/auth/me` → usuário da sessão

Rotas protegidas exigem `Authorization: Bearer <token>`. As permissões são aplicadas com
`@PreAuthorize` por perfil:

| Perfil | Acesso |
| --- | --- |
| `ALUNO` | matrícula/cancelamento, próprias matrículas, histórico, disciplinas disponíveis, próprio perfil |
| `PROFESSOR` | disciplinas ministradas, alunos por disciplina, lançamento de notas |
| `SECRETARIA` / `ADMIN` | CRUDs de alunos, professores, cursos, disciplinas e períodos; abertura/fechamento de período; relatórios |

Rotas públicas: `POST /api/auth/login`, `POST /api/auth/register` e `GET /api/status`.

## 📚 Endpoints

- **Auth** — `/api/auth` (`/login`, `/register`, `/me`)
- **Alunos** — `/api/alunos` (CRUD restrito à secretaria/admin, `/me`, `/{id}`)
- **Professores** — `/api/professores` (CRUD restrito à secretaria/admin)
- **Cursos** — `/api/cursos` (CRUD, `/{id}/disciplinas`)
- **Disciplinas** — `/api/disciplinas` (CRUD, filtros, `/disponiveis` para o aluno, `/{id}/alunos`)
- **Matrículas** — `/api/matriculas` (criar, listar por aluno/período, listar por disciplina, cancelar, `PUT /{id}/nota`)
- **Períodos** — `/api/periodos` (CRUD, `/ativo`, `POST /{id}/abrir`, `POST /{id}/fechar`)
- **Relatórios** — `/api/relatorios` (`/disciplinas`, `/matriculas`, `/carga-horaria`)
- **Notificações** — `/api/notificacoes` (por aluno, listagem geral, `PUT /{id}/pagar`)
- **Dashboard** — `/api/dashboard` (indicadores por perfil)
- **Status** — `/api/status` (health check público da API e do MongoDB)

Formatos de payload, enums e códigos de erro: [`docs/API.md`](../../docs/API.md).

## 📏 Regras de negócio

1. No máximo **4 disciplinas obrigatórias** e **2 optativas** por aluno/período.
2. Máximo de **60 vagas** por disciplina; ao atingir o limite, novas inscrições são recusadas.
3. Sem matrícula duplicada, em período fechado ou em disciplina cancelada/encerrada.
4. Ao fechar o período, disciplinas com **menos de 3** matrículas confirmadas são
   `CANCELADA`; as demais permanecem `ATIVA`.
5. Ao matricular e ao fechar o período são geradas notificações de cobrança por aluno.

## 🗂️ Estrutura

```
src/main/java/com/matriculas/
├── MatriculasApplication.java
├── config/        # SecurityConfig, CorsConfig e DataSeeder
├── controller/    # endpoints REST (auth, CRUDs, relatórios, dashboard, status)
├── exception/     # ApiException + GlobalExceptionHandler
├── model/
│   ├── dto/       # contratos de entrada/saída
│   ├── entity/    # documentos MongoDB (BaseEntity, Usuario, Aluno, ...)
│   └── types/     # enums (TipoUsuario, TipoMatricula, StatusMatricula, StatusPeriodo...)
├── repository/    # interfaces Spring Data MongoDB
├── security/      # JWT + UserDetails
└── service/       # regras de negócio

src/main/resources/application.yml
```

Sem Lombok e sem biblioteca externa de JWT: os getters/setters são explícitos e o token é
assinado com `HmacSHA256`.

## 🐳 Deploy

O `Dockerfile` da raiz faz build multi-stage (Maven 3.9 + JDK 17 → JRE 17) e respeita a
variável `PORT` (o Render injeta esse valor; localmente o padrão é `8080`):

```bash
docker build -t sistema-matriculas .
docker run -p 8080:8080 -e MONGODB_URI="mongodb+srv://..." -e JWT_SECRET="..." sistema-matriculas
```

> Em plataformas como o Render, cadastre `MONGODB_URI`, `JWT_SECRET` e `CORS_ORIGINS`
> no painel do serviço. O `.env` é local, está no `.gitignore` e **não** acompanha o
> deploy. Passo a passo completo no [README da raiz](../../README.md#-deploy).

## 🧪 Testes

Ainda não há testes automatizados no módulo. A validação é manual, seguindo o roteiro de
[`docs/EXECUCAO.md`](../../docs/EXECUCAO.md).
