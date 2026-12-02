# Sistema de Matrículas — Back-end (Spring Boot + MongoDB) 🍃

API REST do **Sistema de Matrículas** (DIAW · Laboratório 03).

| Item | Valor |
| --- | --- |
| Linguagem | Java 17+ (compila com `release 17`) |
| Framework | Spring Boot 3.4.1 |
| Banco | MongoDB |
| Autenticação | JWT (HS256) + BCrypt |
| Porta local | `http://localhost:8080` |

O contrato completo da API está em [`docs/API.md`](../../docs/API.md) e o passo a passo de
execução em [`docs/EXECUCAO.md`](../../docs/EXECUCAO.md).

## 🚀 Executando

Pré-requisitos: Java 17+, Maven e MongoDB (local via Docker ou Atlas).

```bash
# na raiz do repositório: sobe o MongoDB local
docker compose up -d

# na pasta do back-end
cd codigo/Back
mvn spring-boot:run
```

Ou gere o jar:

```bash
mvn -DskipTests package
java -jar target/sistema-matriculas-0.0.1-SNAPSHOT.jar
```

Por padrão a API usa `mongodb://localhost:27017/sistema_matriculas`.

### Variáveis de ambiente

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
- `POST /api/auth/register` → cria usuário ALUNO + perfil
- `GET /api/auth/me`

Rotas protegidas exigem `Authorization: Bearer <token>`.

## 📚 Endpoints

- **Alunos** — `/api/alunos` (CRUD, `/me`)
- **Professores** — `/api/professores` (CRUD)
- **Cursos** — `/api/cursos` (CRUD, `/disciplinas`)
- **Disciplinas** — `/api/disciplinas` (CRUD, filtros, `/disponiveis`, `/alunos`)
- **Matrículas** — `/api/matriculas` (criar, listar, cancelar, lançar nota)
- **Períodos** — `/api/periodos` (CRUD, `/ativo`, `/abrir`, `/fechar`)
- **Relatórios** — `/api/relatorios` (disciplinas, matrículas, carga horária)
- **Notificações** — `/api/notificacoes`
- **Dashboard** — `/api/dashboard`

## 📏 Regras de negócio

1. No máximo **4 disciplinas obrigatórias** e **2 optativas** por aluno/período.
2. Máximo de **60 vagas** por disciplina.
3. Sem matrícula duplicada, em período fechado ou em disciplina cancelada/encerrada.
4. Ao fechar o período, disciplinas com **menos de 3** matrículas confirmadas são
   canceladas; as demais permanecem ativas.
5. Ao matricular/fechar o período são geradas notificações de cobrança por aluno.

## 🗂️ Estrutura

```
src/main/java/com/matriculas/
├── config/        # segurança, CORS, seed
├── controller/    # endpoints REST
├── exception/     # tratamento global de erros
├── model/
│   ├── dto/       # contratos de entrada/saída
│   ├── entity/    # documentos MongoDB
│   └── types/     # enums
├── repository/    # MongoRepository
├── security/      # JWT + UserDetails
└── service/       # regras de negócio
```

Sem Lombok e sem biblioteca externa de JWT: os getters/setters são explícitos e o token é
assinado com `HmacSHA256`.
