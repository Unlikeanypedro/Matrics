# API — Sistema de Matrículas (DIAW Lab 03)

> Contrato oficial de integração entre o Back (Spring Boot) e o Front (React + Vite).
> Base URL local: `http://localhost:8080`
> Todas as rotas (exceto `/api/auth/login` e `/api/auth/register`) exigem o header
> `Authorization: Bearer <token>`.

## Convenções

- Datas de período: `yyyy-MM-dd` (ex.: `2026-08-01`).
- Datas/horas de matrícula e notificação: ISO-8601 (`2026-12-02T16:00:00Z`).
- Erros: HTTP 4xx/5xx + corpo `{ "mensagem": "...", "status": 400, "timestamp": "..." }`.
- Listas retornam arrays JSON puros. Objetos retornam o objeto puro.
- IDs são `String` (ObjectId do Mongo serializado).

## Erros

Todas as exceções passam pelo `GlobalExceptionHandler` e retornam o mesmo formato:

```json
{ "mensagem": "Dados inválidos", "status": 400, "timestamp": "2026-12-02T16:00:00Z" }
```

| Status | Quando ocorre |
| --- | --- |
| `400` | Validação de campos, JSON malformado, parâmetro com tipo inválido ou regra de negócio violada (ex.: 5ª obrigatória, disciplina lotada) |
| `401` | Sem token, token inválido/expirado ou credenciais incorretas |
| `403` | Perfil sem permissão para a rota (`@PreAuthorize`) |
| `404` | Recurso não encontrado (`RecursoNaoEncontradoException`) |
| `409` | Registro duplicado (e-mail já cadastrado) |
| `500` | Erro inesperado no servidor |

## Enums

- `TipoUsuario`: `ADMIN | PROFESSOR | SECRETARIA | ALUNO`
- `StatusDisciplina`: `ATIVA | CANCELADA | ENCERRADA | AGUARDANDO`
- `StatusMatricula`: `PENDENTE | CONFIRMADA | CANCELADA`
- `TipoMatricula`: `OBRIGATORIA | OPTATIVA`
- `StatusPeriodo`: `PLANEJADO | ABERTO | FECHADO`
- `StatusNotificacao`: `PENDENTE | PAGA`

---

## 1. Autenticação (`/api/auth`)

### POST `/api/auth/login`
```json
{ "email": "aluno@pucminas.br", "senha": "123456" }
```
Resposta 200:
```json
{
  "token": "eyJ...",
  "usuario": {
    "id": "...", "nome": "Ana Souza", "email": "aluno@pucminas.br", "tipo": "ALUNO",
    "alunoId": "...", "professorId": null
  }
}
```

### POST `/api/auth/register`
Público. Cria um usuário ALUNO + perfil de aluno.
```json
{ "nome": "Novo Aluno", "email": "novo@aluno.com", "senha": "123456", "cursoId": "opcional" }
```
Resposta 201: mesmo formato do login.

### GET `/api/auth/me`
Retorna o usuário autenticado (mesmo objeto `usuario`).

---

## 2. Alunos (`/api/alunos`)

- `GET /api/alunos?nome=` → `[Aluno]` (SECRETARIA/ADMIN; filtro `nome` opcional)
- `GET /api/alunos/{id}` → `Aluno`
- `GET /api/alunos/me` → `Aluno` do usuário logado (ALUNO)
- `POST /api/alunos` (SECRETARIA/ADMIN)
  ```json
  { "nome": "..", "email": "..", "senha": "..", "matricula": "2026001", "cursoId": ".." }
  ```
- `PUT /api/alunos/{id}`
- `DELETE /api/alunos/{id}`

Objeto `Aluno`:
```json
{
  "id": "...", "usuarioId": "...", "nome": "...", "email": "...",
  "matricula": "2026001", "cursoId": "...", "cursoNome": "Engenharia de Software",
  "ativo": true
}
```

---

## 3. Professores (`/api/professores`)

- `GET /api/professores` → `[Professor]`
- `GET /api/professores/{id}` → `Professor`
- `POST /api/professores` (SECRETARIA/ADMIN)
  ```json
  { "nome": "..", "email": "..", "senha": ".." }
  ```
- `PUT /api/professores/{id}`
- `DELETE /api/professores/{id}`

Objeto `Professor`:
```json
{ "id": "...", "usuarioId": "...", "nome": "...", "email": "...", "totalDisciplinas": 2 }
```

---

## 4. Cursos (`/api/cursos`)

- `GET /api/cursos` → `[Curso]`
- `GET /api/cursos/{id}` → `Curso`
- `POST /api/cursos` (SECRETARIA/ADMIN) `{ "nome": "..", "creditos": 240 }`
- `PUT /api/cursos/{id}`
- `DELETE /api/cursos/{id}`
- `GET /api/cursos/{id}/disciplinas` → `[Disciplina]`

Objeto `Curso`:
```json
{ "id": "...", "nome": "...", "creditos": 240, "totalDisciplinas": 6 }
```

---

## 5. Disciplinas (`/api/disciplinas`)

- `GET /api/disciplinas?cursoId=&periodoId=&professorId=&status=` → `[Disciplina]`
- `GET /api/disciplinas/{id}` → `Disciplina`
- `GET /api/disciplinas/{id}/alunos` → `[Aluno]` (PROFESSOR/SECRETARIA)
- `GET /api/disciplinas/disponiveis?periodoId=&alunoId=` → `[Disciplina]` (ALUNO)
- `POST /api/disciplinas` (SECRETARIA/ADMIN)
  ```json
  {
    "nome": "..", "codigo": "ES001", "creditos": 4, "vagas": 60,
    "cursoId": "..", "professorId": "..", "periodoId": "..", "obrigatoria": true
  }
  ```
- `PUT /api/disciplinas/{id}`
- `DELETE /api/disciplinas/{id}`

Objeto `Disciplina`:
```json
{
  "id": "...", "nome": "...", "codigo": "ES001", "creditos": 4, "vagas": 60,
  "cursoId": "...", "cursoNome": "...", "professorId": "...", "professorNome": "...",
  "periodoId": "...", "obrigatoria": true, "status": "ATIVA",
  "matriculados": 12, "vagasDisponiveis": 48
}
```

---

## 6. Matrículas (`/api/matriculas`)

Regras aplicadas no backend:
- Máximo **4 disciplinas OBRIGATORIAS** e **2 OPTATIVAS** por aluno por período.
- Disciplina não pode ultrapassar **60** matriculados (status CONFIRMADA).
- Não permitir matrícula duplicada, em período fechado, ou disciplina CANCELADA/ENCERRADA.

- `POST /api/matriculas` (ALUNO/SECRETARIA/ADMIN)
  ```json
  { "alunoId": "...", "disciplinaId": "...", "tipo": "OBRIGATORIA", "opcao": 1 }
  ```
  Resposta 201: `Matricula`
- `GET /api/matriculas/aluno/{alunoId}` → `[Matricula]`
- `GET /api/matriculas/aluno/{alunoId}/periodo/{periodoId}` → `[Matricula]`
- `GET /api/matriculas/disciplina/{disciplinaId}` → `[Matricula]`
- `DELETE /api/matriculas/{id}` → cancela (status CANCELADA)
- `PUT /api/matriculas/{id}/nota` (PROFESSOR/SECRETARIA) `{ "nota": 8.5 }`

Objeto `Matricula`:
```json
{
  "id": "...", "alunoId": "...", "alunoNome": "...", "alunoMatricula": "2026001",
  "disciplinaId": "...", "disciplinaNome": "...", "disciplinaCodigo": "ES001",
  "tipo": "OBRIGATORIA", "opcao": 1, "status": "CONFIRMADA",
  "nota": null, "periodoId": "...", "dataMatricula": "2026-12-02T16:00:00Z"
}
```

---

## 7. Períodos (`/api/periodos`)

- `GET /api/periodos` → `[Periodo]`
- `GET /api/periodos/ativo` → `Periodo` (404 se não houver)
- `POST /api/periodos` (SECRETARIA/ADMIN) `{ "nome": "2026/2", "dataInicio": "2026-08-01", "dataFim": "2026-12-20" }`
- `PUT /api/periodos/{id}`
- `DELETE /api/periodos/{id}`
- `POST /api/periodos/{id}/abrir` → status ABERTO
- `POST /api/periodos/{id}/fechar` → status FECHADO + recalcula disciplinas
  (>= 3 confirmadas → ATIVA; < 3 → CANCELADA) e gera notificações de cobrança.

Objeto `Periodo`:
```json
{
  "id": "...", "nome": "2026/2", "dataInicio": "2026-08-01", "dataFim": "2026-12-20",
  "status": "ABERTO", "totalMatriculas": 24, "totalAlunos": 6
}
```

---

## 8. Relatórios (`/api/relatorios`)

- `GET /api/relatorios/disciplinas` → `[RelatorioDisciplina]`
  ```json
  { "disciplinaId": "...", "nome": "...", "codigo": "ES001", "status": "ATIVA",
    "matriculados": 12, "vagas": 60, "minimoAtingido": true }
  ```
- `GET /api/relatorios/matriculas?periodoId=` → `[RelatorioMatricula]`
  ```json
  { "periodo": "2026/2", "aluno": "...", "disciplina": "...", "tipo": "OBRIGATORIA", "status": "CONFIRMADA" }
  ```
- `GET /api/relatorios/carga-horaria?alunoId=` → `[RelatorioCargaHoraria]`
  ```json
  { "alunoId": "...", "aluno": "...", "totalDisciplinas": 6, "totalCreditos": 24, "cargaHoraria": 360 }
  ```

---

## 9. Notificações (`/api/notificacoes`)

- `GET /api/notificacoes/aluno/{alunoId}` → `[Notificacao]`
- `GET /api/notificacoes` (SECRETARIA/ADMIN) → `[Notificacao]`
- `PUT /api/notificacoes/{id}/pagar` → status PAGA

Objeto `Notificacao`:
```json
{
  "id": "...", "alunoId": "...", "alunoNome": "...", "periodoId": "...",
  "periodoNome": "2026/2", "valor": 480.0, "status": "PENDENTE",
  "descricao": "Cobrança 2026/2", "dataGeracao": "2026-12-02T16:00:00Z"
}
```

---

## 10. Dashboard (`/api/dashboard`)

`GET /api/dashboard` → contadores para a home de cada perfil:
```json
{
  "totalAlunos": 10, "totalProfessores": 3, "totalCursos": 2,
  "totalDisciplinas": 6, "disciplinasAtivas": 5, "disciplinasCanceladas": 1,
  "totalMatriculas": 24, "matriculasConfirmadas": 20,
  "periodoAtivo": { "id": "...", "nome": "2026/2", "status": "ABERTO" }
}
```

---

## 11. Status (health check)

`GET /api/status` — público, sem autenticação.

```json
{ "api": "online", "mongodb": "online" }
```

`mongodb` fica `offline` se o ping ao banco falhar. Usado pela página de erro do front.

---

## 12. Usuários de teste (seed)

| Perfil | E-mail | Senha |
|--------|--------|-------|
| Secretaria | `secretaria@pucminas.br` | `123456` |
| Professor | `professor@pucminas.br` | `123456` |
| Aluno | `aluno@pucminas.br` | `123456` |
| Admin | `admin@pucminas.br` | `123456` |
| Alunos extras | `aluno2@pucminas.br` … `aluno6@pucminas.br` | `123456` |

O `DataSeeder` só popula o banco quando ainda não existe nenhum usuário. Ele cria 1 curso,
o período `2026/2` (ABERTO), 6 disciplinas (4 obrigatórias + 2 optativas) e 6 alunos: o
`aluno@pucminas.br` começa **sem matrículas** (para testar o fluxo) e os 5 extras já vêm
matriculados nas obrigatórias, populando dashboard e relatórios.
