# Diagrama de Sequência — Sistema de Matrículas

## Visão Geral

Fluxos de interação entre o **front-end (React)**, a **API (Spring Boot)**, o **MongoDB** e o
**sistema de cobranças**, usando os endpoints realmente implementados (contrato completo em
[`API.md`](./API.md)).

- **Front-end:** `httpClient.requisicao()` anexa `Authorization: Bearer <token>` em todas as
  chamadas autenticadas.
- **Back-end:** `Controller → Service → Repository → MongoDB`; as regras de negócio ficam nos
  *services* e as permissões no `@PreAuthorize` dos controllers.
- **Cobrança:** representada pela `NotificacaoCobranca`, gerada/atualizada pelo
  `NotificacaoService`.

---

## Cenário 1: Login de usuário

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant F as Front-end React
    participant API as AuthController
    participant S as AuthService
    participant DB as MongoDB

    U->>F: Informa e-mail e senha
    F->>API: POST /api/auth/login { email, senha }
    API->>S: login(AuthDTO)
    S->>DB: UsuarioRepository.findByEmail(email)
    DB-->>S: Usuario (senha com hash BCrypt)
    alt Credenciais inválidas
        S-->>API: RegraNegocioException
        API-->>F: 400 { mensagem, status, timestamp }
        F-->>U: Toast de erro
    else Credenciais válidas
        S->>S: BCrypt.matches(senha) + JwtTokenProvider.gerarToken()
        S-->>API: LoginResponseDTO { token, usuario }
        API-->>F: 200 { token, usuario }
        F->>F: localStorage (matrics.token / matrics.usuario)
        F-->>U: Redireciona por perfil (ROTAS_POR_TIPO)
    end
```

Ao recarregar a aplicação, o front chama `GET /api/auth/me` para revalidar a sessão.

---

## Cenário 2: Aluno realiza matrícula

```mermaid
sequenceDiagram
    autonumber
    actor A as Aluno
    participant F as MatriculaPage
    participant API as MatriculaController
    participant S as MatriculaService
    participant DB as MongoDB
    participant N as NotificacaoService

    A->>F: Abre "Nova matrícula"
    F->>API: GET /api/alunos/me
    API-->>F: Aluno do usuário logado
    F->>API: GET /api/periodos/ativo
    API-->>F: Período ABERTO (ou 404)
    F->>API: GET /api/disciplinas/disponiveis?periodoId=&alunoId=
    API-->>F: Disciplinas com vaga (sem as já matriculadas)
    F-->>A: Lista separada em obrigatórias e optativas

    A->>F: Seleciona disciplina
    F->>API: POST /api/matriculas { alunoId, disciplinaId, tipo, opcao }
    API->>S: criar(MatriculaDTO)
    S->>DB: Busca aluno, disciplina e período
    S->>S: Valida regras de negócio
    alt Regra violada (período fechado, duplicada, 4+2, 60 vagas, disciplina cancelada/encerrada)
        S-->>API: RegraNegocioException
        API-->>F: 400 { mensagem, status, timestamp }
        F-->>A: Toast/modal de erro
    else Matrícula válida
        S->>DB: save(Matricula status=CONFIRMADA)
        S->>N: recalcular(alunoId, periodoId)
        N->>DB: Gera/atualiza NotificacaoCobranca (PENDENTE)
        S-->>API: MatriculaDTO
        API-->>F: 201 MatriculaDTO
        F-->>A: Toast de sucesso + lista atualizada
    end
```

**Regras validadas em `MatriculaService.criar()`:** aluno ativo, disciplina existente, período
`ABERTO`, disciplina não `CANCELADA`/`ENCERRADA`, sem matrícula duplicada no período, máximo 4
`OBRIGATORIA` e 2 `OPTATIVA` confirmadas, e vagas disponíveis (padrão 60).

---

## Cenário 3: Aluno cancela matrícula

```mermaid
sequenceDiagram
    autonumber
    actor A as Aluno
    participant F as MinhasMatriculasPage
    participant API as MatriculaController
    participant S as MatriculaService
    participant DB as MongoDB

    A->>F: Abre "Minhas matrículas"
    F->>API: GET /api/matriculas/aluno/{alunoId}
    API-->>F: [MatriculaDTO]
    A->>F: Clica em "Cancelar"
    F->>API: DELETE /api/matriculas/{id}
    API->>S: cancelar(id)
    S->>DB: Matrícula → status CANCELADA
    S-->>API: MatriculaDTO atualizada
    API-->>F: 200
    F-->>A: Lista atualizada (a vaga volta a ficar disponível)
```

---

## Cenário 4: Professor consulta alunos e lança nota

```mermaid
sequenceDiagram
    autonumber
    actor P as Professor
    participant F as Front-end React
    participant API as API Spring Boot
    participant DB as MongoDB

    P->>F: Acessa "Minhas disciplinas"
    F->>API: GET /api/disciplinas?professorId={id}
    API->>DB: DisciplinaRepository (filtro por professor)
    DB-->>API: Disciplinas do professor
    API-->>F: [DisciplinaDTO]
    P->>F: Abre a disciplina
    F->>API: GET /api/disciplinas/{id}/alunos
    API->>DB: Matrículas confirmadas + dados do aluno
    DB-->>API: Lista
    API-->>F: [AlunoDTO]
    P->>F: Informa a nota
    F->>API: PUT /api/matriculas/{matriculaId}/nota { nota }
    API-->>F: 200 MatriculaDTO
    F-->>P: Nota salva (aparece no histórico do aluno)
```

`GET /api/disciplinas/{id}/alunos` e `PUT /api/matriculas/{id}/nota` exigem
`PROFESSOR`, `SECRETARIA` ou `ADMIN`.

---

## Cenário 5: Secretaria fecha o período de matrículas

```mermaid
sequenceDiagram
    autonumber
    actor S as Secretaria
    participant F as GerenciarPeriodosPage
    participant API as PeriodoController
    participant PS as PeriodoService
    participant DB as MongoDB
    participant N as NotificacaoService

    S->>F: Clica em "Fechar período"
    F->>API: POST /api/periodos/{id}/fechar
    API->>PS: fechar(id)
    PS->>DB: Período → status FECHADO
    PS->>DB: Para cada disciplina do período, conta matrículas CONFIRMADA
    PS->>DB: 3 ou mais → ATIVA / menos de 3 → CANCELADA
    PS->>N: Gera/atualiza cobranças por aluno
    N->>DB: NotificacaoCobranca (PENDENTE)
    PS-->>API: PeriodoDTO
    API-->>F: 200 PeriodoDTO
    F-->>S: Período fechado + relatórios atualizados
```

---

## Fluxos de Evento Críticos

| Fluxo | Descrição |
| --- | --- |
| **Login** | Credenciais válidas → JWT + usuário; sessão revalidada por `GET /api/auth/me` |
| **Matrícula normal** | Seleção → validação das regras → `CONFIRMADA` → notificação de cobrança |
| **Vagas esgotadas** | 60 matrículas confirmadas → `400` "não possui mais vagas disponíveis" |
| **Disciplina cancelada** | Ao fechar o período, menos de 3 alunos → `CANCELADA` |
| **Acesso negado** | Perfil sem permissão → `403`; sem token/expirado → `401` |
| **Health check** | `GET /api/status` retorna `api`/`mongodb` online/offline |

## Endpoints por componente

| Componente | Endpoints |
| --- | --- |
| Auth | `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me` |
| Alunos | `GET/POST/PUT/DELETE /api/alunos`, `GET /api/alunos/me` |
| Professores | `GET/POST/PUT/DELETE /api/professores` |
| Cursos | `GET/POST/PUT/DELETE /api/cursos`, `GET /api/cursos/{id}/disciplinas` |
| Disciplinas | `GET/POST/PUT/DELETE /api/disciplinas`, `/disponiveis`, `/{id}/alunos` |
| Matrículas | `POST /api/matriculas`, `GET /api/matriculas/aluno/{id}`, `DELETE /{id}`, `PUT /{id}/nota` |
| Períodos | `GET/POST/PUT/DELETE /api/periodos`, `/ativo`, `POST /{id}/abrir`, `POST /{id}/fechar` |
| Relatórios | `GET /api/relatorios/disciplinas`, `/matriculas`, `/carga-horaria` |
| Notificações | `GET /api/notificacoes`, `GET /api/notificacoes/aluno/{id}`, `PUT /{id}/pagar` |
| Dashboard | `GET /api/dashboard` |
| Status | `GET /api/status` |

---

*Documento do DIAW Laboratório 03 — Sistema de Matrículas*
*Professor: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software — PUC Minas*
