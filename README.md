<!-- Documentação principal do projeto — DIAW · Laboratório 03 -->

---

# 🎓 Sistema de Matrículas — Matrics 👨‍💻

> [!NOTE]
> Sistema que informatiza a matrícula de uma universidade: a **secretaria** gera o currículo do semestre e mantém cursos, disciplinas, professores e alunos; o **aluno** se matricula em 4 disciplinas obrigatórias + 2 optativas e pode cancelar matrículas dentro do período; o **professor** consulta quem está matriculado e lança notas. Ao se inscrever, o aluno é notificado pelo sistema de cobranças.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este repositório reúne o projeto completo do <b>Sistema de Matrículas</b> desenvolvido para o <b>Laboratório 03</b> da disciplina de <b>Desenvolvimento e Integração de Aplicações Web (DIAW)</b> do curso de Engenharia de Software da PUC Minas. A aplicação é dividida em duas partes: um <b>back-end</b> em <b>Spring Boot (Java)</b> com persistência em <b>MongoDB</b> e autenticação por <b>JWT</b>, e um <b>front-end</b> em <b>React + Vite</b>, com áreas separadas por perfil de usuário (aluno, professor, secretaria e administrador). Além do código, o repositório mantém os <i>modelos UML</i> (casos de uso, classes e sequência), o contrato da API e o roteiro de execução, permitindo que o sistema seja reproduzido do zero.
      </div>
    </td>
    <td>
      <div>
        <img src="codigo/Front/src/assets/images/pucminas-logo.png" alt="Logo do Projeto" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

![Java](https://img.shields.io/badge/Java-17-007ec6?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4.1-007ec6?style=for-the-badge&logo=springboot&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-3.9+-007ec6?style=for-the-badge&logo=apachemaven&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-007ec6?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-19-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![GitHub last commit](https://img.shields.io/github/last-commit/Unlikeanypedro/Matrics?style=for-the-badge&color=007ec6&logo=git)
![GitHub repo size](https://img.shields.io/github/repo-size/Unlikeanypedro/Matrics?style=for-the-badge&logo=files)

**Protótipo funcional de ponta a ponta** — back-end, front-end e banco integrados, com os diagramas UML versionados em [`docs/`](./docs). Ainda não há testes automatizados (veja [Testes](#-testes)).

---

## 📚 Índice

- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
    - [Pré-requisitos](#pré-requisitos)
    - [Banco de Dados](#banco-de-dados)
    - [Variáveis de Ambiente](#-variáveis-de-ambiente)
    - [Como Executar a Aplicação](#-como-executar-a-aplicação)
    - [Usuários de Teste (seed)](#-usuários-de-teste-seed)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis

- 📦 **Repositório:** [github.com/Unlikeanypedro/Matrics](https://github.com/Unlikeanypedro/Matrics)
- 📖 **Contrato da API:** [`docs/API.md`](./docs/API.md) — rotas, payloads, enums e códigos de erro.
- ▶️ **Como executar:** [`docs/EXECUCAO.md`](./docs/EXECUCAO.md) — passo a passo completo (MongoDB, back-end, front-end e roteiro de teste).
- 🧩 **Modelos UML:**
    - [Casos de Uso](./docs/Use_Case_Diagram.md)
    - [Diagrama de Classes](./docs/Class_Diagram.md)
    - [Diagrama de Sequência](./docs/Sequence_Diagram.md)
- 📄 **Enunciado:** [`docs/DIAW_-_LABORATÓRIO_03_-_Sistema_de_Matrículas.pdf`](./docs/DIAW_-_LABORAT%C3%93RIO_03_-_Sistema_de_Matr%C3%ADculas.pdf)

> Não há demo pública: a aplicação é executada localmente (veja [Instalação e Execução](#-instalação-e-execução)).

---

## 📝 Sobre o Projeto

Uma universidade precisa informatizar o processo de matrículas, hoje feito pela secretaria. O sistema centraliza o currículo de cada semestre, as disciplinas, os professores e os alunos, e permite que o próprio aluno faça sua matrícula dentro de uma janela de tempo definida.

- **Por que existe** — atender ao Laboratório 03 da disciplina DIAW, projetando e implementando o sistema a partir de um enunciado de *Product Owner*.
- **Qual problema resolve** — substitui o controle manual da secretaria: valida automaticamente as regras acadêmicas (limite de disciplinas por aluno, vagas por disciplina, número mínimo de alunos para a turma abrir), evita matrículas duplicadas e dispara a cobrança do semestre.
- **Contexto** — acadêmico (PUC Minas · Engenharia de Software · 2026/2).
- **Onde pode ser utilizado** — como base para sistemas de matrícula de instituições de ensino e como referência de projeto full stack Spring Boot + React + MongoDB com autenticação por perfil.

### Regras de negócio do domínio

| Regra | Descrição |
| --- | --- |
| Disciplinas por aluno | No máximo **4 obrigatórias** (1ª opção) e **2 optativas** por aluno/período. |
| Vagas por disciplina | Máximo de **60** alunos inscritos; ao atingir o limite, as inscrições são encerradas. |
| Ativação da disciplina | Ao fechar o período, a disciplina só fica **ATIVA** com **≥ 3** alunos confirmados; abaixo disso é **CANCELADA**. |
| Período de matrículas | Só é possível matricular/cancelar com o período **ABERTO**. |
| Cobrança | Após a inscrição (e ao fechar o período) o sistema de cobranças é notificado e gera a notificação por aluno. |
| Autenticação | Todos os usuários (aluno, professor, secretaria, admin) têm senha e fazem login; as rotas são protegidas por perfil. |

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação e autorização:** login com e-mail/senha, token JWT, cadastro de aluno e revalidação de sessão (`/api/auth/me`), com rotas protegidas por perfil (`ALUNO`, `PROFESSOR`, `SECRETARIA`, `ADMIN`).
- 🧑‍🎓 **Área do aluno:** painel, matrícula (4 obrigatórias + 2 optativas), cancelamento, histórico com notas e edição de perfil.
- 👨‍🏫 **Área do professor:** painel, disciplinas ministradas, lista de alunos por disciplina e lançamento de notas.
- 🗂️ **Área da secretaria:** CRUD de alunos, cursos, disciplinas e professores; criação, abertura e fechamento de períodos de matrícula; relatórios acadêmicos.
- 📚 **Currículo:** cursos com nome e créditos, compostos por disciplinas com código, carga horária, créditos, vagas e professor responsável.
- 📊 **Relatórios:** disciplinas (ocupação/status), matrículas e carga horária por aluno.
- 💳 **Cobrança:** notificações de cobrança por aluno/período, com status `PENDENTE`/`PAGA`.
- 🩺 **Health check:** `GET /api/status` informa se a API e o MongoDB estão acessíveis.

---

## 👥 Histórias de Usuário

Requisito do laboratório: descrição dos casos de uso em histórias de usuário (ver também o [Diagrama de Casos de Uso](./docs/Use_Case_Diagram.md)).

| ID | Ator | História | Critérios de aceitação |
| --- | --- | --- | --- |
| US01 | Todos | Como usuário, quero entrar no sistema com e-mail e senha para acessar as funcionalidades do meu perfil. | Credenciais válidas retornam token JWT e os dados do usuário; credenciais inválidas retornam 401; sou redirecionado para a área do meu perfil. |
| US02 | Aluno | Como visitante, quero me cadastrar como aluno para poder usar o sistema. | O cadastro cria um usuário do tipo `ALUNO` com o perfil de aluno vinculado; e-mail duplicado é recusado. |
| US03 | Secretaria | Como secretaria, quero cadastrar cursos com nome e créditos para montar o currículo do semestre. | Curso criado com nome e créditos; posso editar e excluir; cada curso lista suas disciplinas. |
| US04 | Secretaria | Como secretaria, quero cadastrar disciplinas vinculadas a um curso, com carga horária, créditos, vagas e professor. | Disciplina criada com vagas padrão de 60; posso filtrar por curso/período e alterar status. |
| US05 | Secretaria | Como secretaria, quero manter os dados de professores e alunos. | CRUD completo; aluno possui matrícula acadêmica e curso; professor pode ser associado a disciplinas. |
| US06 | Secretaria | Como secretaria, quero criar períodos de matrícula e abri-los/fechá-los. | Só existe um período aberto por vez; abrir/fechar altera o status e, ao fechar, aplica a regra de ativação das disciplinas. |
| US07 | Aluno | Como aluno, quero me matricular em até 4 disciplinas obrigatórias e 2 optativas no período aberto. | O sistema bloqueia a 5ª obrigatória e a 3ª optativa, matrícula duplicada, disciplina lotada (60), cancelada/encerrada ou período fechado. |
| US08 | Aluno | Como aluno, quero cancelar uma matrícula feita anteriormente. | O cancelamento só é permitido com o período aberto; a vaga volta a ficar disponível. |
| US09 | Aluno | Como aluno, quero ver apenas disciplinas com vaga disponível para escolher. | A listagem de disciplinas disponíveis exclui lotadas, canceladas e já matriculadas pelo aluno. |
| US10 | Sistema | Como sistema, quero cancelar disciplinas com menos de 3 alunos ao fim do período. | Ao fechar o período, disciplinas com < 3 matrículas confirmadas ficam `CANCELADA` e as demais `ATIVA`. |
| US11 | Sistema | Como sistema de matrículas, quero notificar o sistema de cobranças após a inscrição do aluno. | É gerada uma notificação de cobrança por aluno/período, consultável e marcável como paga. |
| US12 | Professor | Como professor, quero ver os alunos matriculados em cada disciplina que ministro. | Listo minhas disciplinas e, em cada uma, os alunos com seus dados acadêmicos. |
| US13 | Professor | Como professor, quero lançar as notas dos alunos matriculados. | A nota é salva por matrícula e aparece no histórico do aluno. |
| US14 | Aluno | Como aluno, quero consultar meu histórico com disciplinas, notas e situação. | O histórico lista as matrículas do aluno com nota, tipo (obrigatória/optativa) e status. |
| US15 | Secretaria | Como secretaria, quero emitir relatórios acadêmicos. | Relatórios de disciplinas (ocupação/status), matrículas e carga horária por aluno. |
| US16 | Todos | Como usuário autenticado, quero ver um painel com o resumo da minha área. | `GET /api/dashboard` retorna os indicadores adequados ao perfil logado. |

---

## 🛠️ Tecnologias Utilizadas

### Back-end

| Tecnologia | Versão / Uso |
| --- | --- |
| Java (JDK) | 17 no `pom.xml` (`java.version`); compila e roda em JDKs mais novos, incluindo o 25 |
| Spring Boot | 3.4.1 (`spring-boot-starter-web`, `data-mongodb`, `security`, `validation`) |
| Spring Security + JWT | Token **HS256** assinado com `HmacSHA256` (implementação própria, sem biblioteca externa) e senhas com BCrypt |
| Spring Data MongoDB | Repositórios e `MongoTemplate` (health check) |
| Apache Maven | Build e dependências (`mvnw` incluído) |
| MongoDB | Banco NoSQL — local via Docker (`mongo:4.4`) ou **MongoDB Atlas** |

### Front-end

| Tecnologia | Versão / Uso |
| --- | --- |
| React | 19 |
| Vite | 8 (`@vitejs/plugin-react`) |
| react-router-dom | 7 (rotas por perfil com `ProtectedRoute` e `RoleGuard`) |
| CSS puro | Design system em `index.css` + layout em `App.css` (sem framework de UI) |
| `fetch` nativo | Cliente HTTP próprio em `src/services/httpClient.js`, com injeção do token e tratamento de erros |
| Oxlint | Lint (`npm run lint`) |

### Infraestrutura / apoio

- **Docker Compose** — sobe o MongoDB local (`docker-compose.yml`).
- **Dockerfile** do back-end — build multi-stage (Maven + JDK 17 → JRE 17), usado no deploy.
- **`concurrently`** — `npm run dev:all` sobe back-end e front-end juntos.

---

## 🏗️ Arquitetura

Aplicação **cliente-servidor** em camadas, com o front consumindo uma API REST autenticada por token:

```mermaid
flowchart LR
    A["React + Vite<br/>(SPA por perfil)"] -->|"HTTP + Bearer JWT"| B["Controllers<br/>/api/*"]
    B --> C["Services<br/>(regras de negócio)"]
    C --> D["Repositories<br/>Spring Data"]
    D --> E[("MongoDB")]
    C --> F["NotificacaoService<br/>(cobrança)"]
    B --> G["Security<br/>JWT + Roles"]
    G --> C
```

- **Back-end** (`codigo/Back`) — pacote base `com.matriculas`:
    - `controller` — endpoints REST, com `@PreAuthorize` por perfil;
    - `service` — regras de negócio (limites 4+2, 60 vagas, ativação com ≥ 3 alunos, geração de cobrança);
    - `repository` — interfaces Spring Data MongoDB;
    - `model/entity`, `model/dto`, `model/types` — documentos, contratos e enums;
    - `security` — `JwtTokenProvider`, `JwtAuthenticationFilter`, `CustomUserDetails`;
    - `config` — `SecurityConfig`, `CorsConfig` e `DataSeeder` (dados iniciais);
    - `exception` — exceções de domínio + `GlobalExceptionHandler`.
- **Front-end** (`codigo/Front`) — `pages` (uma por rota), `components` (por domínio: aluno, professor, secretaria, auth, layout, shared), `context` (Auth, Notification, Periodo), `hooks`, `services`, `dto`, `routes` e `utils`.
- **Modelagem** — os diagramas que embasaram o código estão em [`docs/Class_Diagram.md`](./docs/Class_Diagram.md), [`docs/Use_Case_Diagram.md`](./docs/Use_Case_Diagram.md) e [`docs/Sequence_Diagram.md`](./docs/Sequence_Diagram.md).

---

## 🚀 Instalação e Execução

O roteiro detalhado (com dicas de troubleshooting) está em [`docs/EXECUCAO.md`](./docs/EXECUCAO.md). Resumo:

### Pré-requisitos

- **Java 17+** (JDK 25 também funciona) e **Maven 3.9+** (ou use o `./mvnw`)
- **Node.js 20+** e **npm**
- **Docker** (para o MongoDB local) **ou** uma connection string do **MongoDB Atlas**

### Banco de Dados

```bash
# na raiz do repositório — sobe o MongoDB local em localhost:27017
docker compose up -d
```

Sem Docker, use o Atlas e exporte `MONGODB_URI` antes de subir o back-end.

> O `docker-compose.yml` usa `mongo:4.4` porque as versões 5.0+ exigem CPU com AVX e podem não iniciar em algumas máquinas.

### 🔑 Variáveis de Ambiente

**1. Back-end (Spring Boot)** — todas opcionais, com padrão em `codigo/Back/src/main/resources/application.yml`:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `MONGODB_URI` | `mongodb://localhost:27017/sistema_matriculas` | Connection string do MongoDB (local ou Atlas) |
| `JWT_SECRET` | `secret-key-matriculas-sistema-2026` | Chave usada para assinar os tokens (troque em produção) |
| `JWT_EXPIRATION` | `86400000` | Validade do token em ms (24 h) |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Origens liberadas no CORS |
| `PORT` | `8080` | Porta HTTP da API (`application.yml` usa `${PORT:8080}`; o Render injeta esse valor) |

**2. Front-end (React + Vite)** — apenas quando a API não está em `http://localhost:8080`:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:8080` | URL do back-end (sem barra no final); veja `codigo/Front/.env.example` |

> O Vite embute `VITE_API_URL` no bundle durante o build — ao alterá-la em produção, é necessário refazer o deploy.

### ▶️ Como Executar a Aplicação

**Terminal 1 — back-end**

```bash
cd codigo/Back
./mvnw spring-boot:run        # ou: mvn spring-boot:run
```

API em `http://localhost:8080`. Na primeira execução o `DataSeeder` popula o banco (somente se ainda não houver usuários).

**Terminal 2 — front-end**

```bash
cd codigo/Front
npm install
npm run dev                   # http://localhost:5173
```

Ou, da pasta `codigo/Front`, suba os dois juntos:

```bash
npm run dev:all               # macOS / Linux
npm run dev:all:windows       # Windows
```

Para gerar artefatos de produção:

```bash
# back-end
cd codigo/Back && ./mvnw -DskipTests package
java -jar target/sistema-matriculas-0.0.1-SNAPSHOT.jar

# front-end
cd codigo/Front && npm run build      # gera dist/
```

### 👤 Usuários de Teste (seed)

Senha de todos: `123456`.

| Perfil | E-mail |
| --- | --- |
| Secretaria | `secretaria@pucminas.br` |
| Professor | `professor@pucminas.br` |
| Aluno | `aluno@pucminas.br` |
| Admin | `admin@pucminas.br` |
| Alunos extras | `aluno2@pucminas.br` … `aluno6@pucminas.br` |

O seed cria 1 curso, o período `2026/2` aberto, 6 disciplinas (4 obrigatórias + 2 optativas) e 5 alunos extras já matriculados nas obrigatórias. O aluno principal começa **sem matrículas**, para testar o fluxo completo de matrícula.

---

## ☁️ Deploy

> ⚠️ **O `.env` não vai para o deploy.** Ele é local e está no `.gitignore`; o
> Render constrói a imagem a partir do Git e **não lê** esse arquivo. As
> variáveis do back-end precisam ser cadastradas em **Render → seu serviço →
> Environment**.

### Back-end (Render + MongoDB Atlas)

1. **Crie o banco no [MongoDB Atlas](https://www.mongodb.com/atlas):**
    - cluster gratuito **M0** e um banco chamado `sistema_matriculas`;
    - em **Database Access**, crie um usuário com senha;
    - em **Network Access**, libere `0.0.0.0/0` (o Render usa IPs de saída dinâmicos);
    - em **Connect → Drivers**, copie a connection string `mongodb+srv://...`.
    - Se a senha tiver `@`, `#`, `:` ou `/`, use a versão **URL-encoded**.

2. **No Render**, crie um **Web Service** do tipo **Docker** apontando para este
   repositório e use **Dockerfile Path = `./Dockerfile`** (o da raiz). O
   `codigo/Back/Dockerfile` é só para build local e não trata a variável `PORT`.

3. **Environment** — cadastre:

   | Variável | Valor |
   | --- | --- |
   | `MONGODB_URI` | `mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/sistema_matriculas?retryWrites=true&w=majority` |
   | `JWT_SECRET` | chave longa e aleatória |
   | `CORS_ORIGINS` | URL do front, ex.: `https://seu-projeto.vercel.app` (sem `/` no final) |
   | `JWT_EXPIRATION` | opcional — padrão `86400000` (24 h) |

   Salve as alterações: o Render reinicia o serviço automaticamente.

4. **Confira** `https://SEU-SERVICO.onrender.com/api/status`. A resposta esperada é
   `{"api":"online","mongodb":"online"}`.

> Se o log mostrar `Connection refused` em `localhost:27017`, a `MONGODB_URI` não
> chegou ao serviço — é exatamente o valor padrão do `application.yml`.

**Alternativa (Blueprint):** o [`render.yaml`](./render.yaml) declara o serviço e
as variáveis. Em **New → Blueprint**, selecione o repositório e informe
`MONGODB_URI` e `CORS_ORIGINS` quando solicitado. Serviços já criados não são
alterados retroativamente pelo arquivo.

### Front-end (Vercel/Netlify)

- Build: `npm run build` na pasta `codigo/Front` (saída em `dist/`).
- Variável `VITE_API_URL` = URL pública do back-end, **sem barra no final**.
- O Vite embute essa variável no bundle: ao alterá-la, refaça o deploy.
- Depois de publicar o front, atualize `CORS_ORIGINS` no Render com a URL final.

---

## 🗂️ Estrutura de Pastas

```text
Matrics/
├── codigo/
│   ├── Back/                      # API Spring Boot (Maven)
│   │   ├── .mvn/ · mvnw · mvnw.cmd
│   │   ├── Dockerfile             # build multi-stage (deploy)
│   │   ├── pom.xml
│   │   ├── README.md              # documentação do back-end
│   │   └── src/
│   │       ├── main/java/com/matriculas/
│   │       │   ├── MatriculasApplication.java
│   │       │   ├── config/        # SecurityConfig, CorsConfig, DataSeeder
│   │       │   ├── controller/    # Auth, Aluno, Professor, Curso, Disciplina,
│   │       │   │                  # Matricula, Periodo, Relatorio, Notificacao,
│   │       │   │                  # Dashboard, Status
│   │       │   ├── exception/     # ApiException + GlobalExceptionHandler
│   │       │   ├── model/
│   │       │   │   ├── entity/    # Usuario, Aluno, Professor, Curso, Disciplina,
│   │       │   │   │              # Matricula, PeriodoMatricula, NotificacaoCobranca
│   │       │   │   ├── dto/       # contratos de entrada/saída
│   │       │   │   └── types/     # enums (TipoUsuario, StatusMatricula, ...)
│   │       │   ├── repository/    # Spring Data MongoDB
│   │       │   ├── security/      # JWT + UserDetails
│   │       │   └── service/       # regras de negócio
│   │       └── main/resources/application.yml
│   └── Front/                     # SPA React + Vite
│       ├── index.html · vite.config.js · package.json
│       ├── .env.example           # VITE_API_URL
│       ├── public/ · imgs/
│       ├── README.md              # documentação do front-end
│       └── src/
│           ├── components/        # aluno, professor, secretaria, auth, layout, shared
│           ├── config/            # URL da API
│           ├── context/           # Auth, Notification, Periodo
│           ├── dto/               # normalização de payloads
│           ├── hooks/             # useApi, useAuth, useCursos, ...
│           ├── pages/             # auth, aluno, professor, secretaria, shared
│           ├── routes/            # AppRoutes + rotas por perfil
│           ├── services/          # um serviço por grupo de endpoints
│           ├── utils/             # constantes, datas, formatação, validação
│           ├── App.jsx · main.jsx
│           └── App.css · index.css
├── docs/
│   ├── API.md                     # contrato REST
│   ├── EXECUCAO.md                # passo a passo de execução
│   ├── Class_Diagram.md           # diagrama de classes
│   ├── Use_Case_Diagram.md        # diagrama de casos de uso
│   ├── Sequence_Diagram.md        # diagrama de sequência
│   └── DIAW_-_LABORATÓRIO_03_-_Sistema_de_Matrículas.pdf
├── docker-compose.yml             # MongoDB local (mongo:4.4)
└── README.md
```

---

## 🧪 Testes

O projeto **não possui testes automatizados** no momento. A verificação é feita com o roteiro manual de [`docs/EXECUCAO.md`](./docs/EXECUCAO.md):

1. Login como aluno → matricular em até 4 obrigatórias + 2 optativas → conferir/cancelar em “Minhas matrículas”.
2. Login como professor → abrir disciplina → lançar notas.
3. Login como secretaria → CRUDs, fechar o período (disciplinas com < 3 alunos viram `CANCELADA` e são geradas as cobranças) e relatórios.

---

## 📖 Documentações utilizadas

- [Enunciado do Laboratório 03 (PDF)](./docs/DIAW_-_LABORAT%C3%93RIO_03_-_Sistema_de_Matr%C3%ADculas.pdf)
- [Contrato da API](./docs/API.md) e [roteiro de execução](./docs/EXECUCAO.md)
- [Spring Boot — Documentação oficial](https://docs.spring.io/spring-boot/index.html)
- [Spring Data MongoDB](https://docs.spring.io/spring-data/mongodb/reference/index.html)
- [Spring Security](https://docs.spring.io/spring-security/reference/index.html)
- [MongoDB Atlas — Documentação](https://www.mongodb.com/docs/atlas/)
- [React](https://react.dev/) · [Vite](https://vite.dev/) · [React Router](https://reactrouter.com/)
- [Template de README do Prof. João Paulo Carneiro Aramuni](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)

---

## 👨‍💻 Autores

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Unlikeanypedro">
        <img src="https://img.shields.io/badge/GitHub-Unlikeanypedro-007ec6?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
        <br/>
        <sub><b>Pedro Oliveira</b></sub>
      </a>
      <br/>
      <sub>Engenharia de Software · PUC Minas</sub>
    </td>
  </tr>
</table>

---

## 🤝 Contribuição

Projeto acadêmico individual. Sugestões e correções são bem-vindas via *issues* ou *pull requests*:

1. Faça um fork do repositório.
2. Crie uma branch (`git checkout -b feature/minha-melhoria`).
3. Commit as mudanças (`git commit -m "feat: minha melhoria"`).
4. Abra um pull request descrevendo a alteração.

---

## 🙏 Agradecimentos

- **Prof. Dr. João Paulo Carneiro Aramuni** — disciplina de Desenvolvimento e Integração de Aplicações Web (DIAW), pelo enunciado e pelo template de README.
- **PUC Minas** — curso de Engenharia de Software.

---

## 📄 Licença

Projeto desenvolvido para fins **acadêmicos**. Nenhuma licença de distribuição foi definida até o momento; o código não deve ser reutilizado comercialmente sem autorização do autor.
