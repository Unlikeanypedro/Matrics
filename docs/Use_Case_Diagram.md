# Diagrama de Casos de Uso — Sistema de Matrículas

## Visão Geral

Casos de uso do **Sistema de Matrículas** (DIAW · Laboratório 03), derivados do enunciado do
*Product Owner* e implementados no back-end (`/api/*`) e no front-end (rotas por perfil).
A descrição em **histórias de usuário** está no [README principal](../README.md#-histórias-de-usuário).

## Atores do Sistema

| Ator | Descrição | Permissões principais |
| --- | --- | --- |
| **ALUNO** | Estudante matriculado em um curso | Matricular-se, cancelar matrícula, consultar histórico e disciplinas disponíveis, editar o próprio perfil |
| **PROFESSOR** | Docente que ministra disciplinas | Consultar suas disciplinas e os alunos matriculados, lançar notas |
| **SECRETARIA** | Equipe administrativa | Gerir cursos, disciplinas, professores, alunos e períodos; abrir/fechar período; emitir relatórios |
| **ADMIN** | Administrador do sistema | Mesmas permissões da secretaria (acesso administrativo total) |

> `TipoUsuario` = `ADMIN | PROFESSOR | SECRETARIA | ALUNO`. As permissões são aplicadas no
> `SecurityConfig` (rotas públicas) e com `@PreAuthorize` nos controllers.

## Diagrama

```mermaid
flowchart LR
    ALUNO([Aluno])
    PROF([Professor])
    SEC([Secretaria / Admin])

    subgraph Autenticação
        UC01[UC01 · Login]
        UC02[UC02 · Cadastrar-se como aluno]
        UC03[UC03 · Consultar próprio perfil]
    end

    subgraph Aluno
        UC04[UC04 · Consultar disciplinas disponíveis]
        UC05[UC05 · Realizar matrícula]
        UC06[UC06 · Cancelar matrícula]
        UC07[UC07 · Consultar histórico e notas]
        UC08[UC08 · Consultar notificações de cobrança]
    end

    subgraph Professor
        UC09[UC09 · Consultar minhas disciplinas]
        UC10[UC10 · Ver alunos matriculados]
        UC11[UC11 · Lançar nota]
    end

    subgraph Secretaria
        UC12[UC12 · Gerir cursos e currículo]
        UC13[UC13 · Gerir disciplinas e vagas]
        UC14[UC14 · Gerir professores e alunos]
        UC15[UC15 · Gerir períodos de matrícula]
        UC16[UC16 · Emitir relatórios]
        UC17[UC17 · Abrir / fechar período]
    end

    subgraph Sistema
        UC18[UC18 · Ativar ou cancelar disciplinas]
        UC19[UC19 · Notificar cobrança]
        UC20[UC20 · Health check da API]
    end

    ALUNO --> UC01
    ALUNO --> UC02
    ALUNO --> UC03
    ALUNO --> UC04
    ALUNO --> UC05
    ALUNO --> UC06
    ALUNO --> UC07
    ALUNO --> UC08

    PROF --> UC01
    PROF --> UC03
    PROF --> UC09
    PROF --> UC10
    PROF --> UC11

    SEC --> UC01
    SEC --> UC03
    SEC --> UC12
    SEC --> UC13
    SEC --> UC14
    SEC --> UC15
    SEC --> UC16
    SEC --> UC17

    UC05 -.->|include| UC04
    UC05 -.->|include| UC19
    UC17 -.->|include| UC18
    UC17 -.->|include| UC19
    UC06 -.->|include| UC19
    UC11 -.->|include| UC10
```

## Casos de Uso

| ID | Caso de uso | Ator | Pré-condição | Fluxo principal | Pós-condição |
| --- | --- | --- | --- | --- | --- |
| UC01 | Login | Todos | Usuário cadastrado | Envia e-mail/senha → API valida BCrypt → devolve JWT + usuário → front redireciona por perfil | Sessão ativa (token no `localStorage`) |
| UC02 | Cadastro de aluno | Visitante | E-mail não cadastrado | `POST /api/auth/register` cria `Usuario` (`ALUNO`) + `Aluno` | Usuário logado |
| UC03 | Consultar perfil | Todos | Autenticado | `GET /api/auth/me` / `GET /api/alunos/me` | Dados exibidos |
| UC04 | Consultar disciplinas disponíveis | Aluno | Período aberto | `GET /api/disciplinas/disponiveis` (exclui lotadas, canceladas e já matriculadas) | Lista de obrigatórias e optativas |
| UC05 | Realizar matrícula | Aluno | Período `ABERTO`, disciplina ativa com vaga | `POST /api/matriculas` → valida 4 obrigatórias + 2 optativas, 60 vagas, duplicidade → `CONFIRMADA` | Matrícula criada + cobrança gerada |
| UC06 | Cancelar matrícula | Aluno | Matrícula existente e período aberto | `DELETE /api/matriculas/{id}` | Status `CANCELADA`, vaga liberada |
| UC07 | Consultar histórico e notas | Aluno | Autenticado | `GET /api/matriculas/aluno/{id}` | Disciplinas, notas, tipo e situação |
| UC08 | Consultar cobranças | Aluno | Matrícula realizada | `GET /api/notificacoes/aluno/{id}` | Notificações `PENDENTE`/`PAGA` |
| UC09 | Consultar minhas disciplinas | Professor | Autenticado | `GET /api/disciplinas?professorId={id}` | Disciplinas ministradas |
| UC10 | Ver alunos da disciplina | Professor | Disciplina do professor | `GET /api/disciplinas/{id}/alunos` | Lista de alunos matriculados |
| UC11 | Lançar nota | Professor | Aluno matriculado | `PUT /api/matriculas/{id}/nota` | Nota salva e visível no histórico |
| UC12 | Gerir cursos/currículo | Secretaria | Autenticado | `GET/POST/PUT/DELETE /api/cursos` + `/{id}/disciplinas` | Currículo atualizado |
| UC13 | Gerir disciplinas/vagas | Secretaria | Curso e período existentes | `GET/POST/PUT/DELETE /api/disciplinas` | Disciplinas ofertadas |
| UC14 | Gerir professores e alunos | Secretaria | Autenticado | CRUD `/api/professores` e `/api/alunos` | Cadastros atualizados |
| UC15 | Gerir períodos | Secretaria | Autenticado | CRUD `/api/periodos` | Períodos cadastrados |
| UC16 | Emitir relatórios | Secretaria | Dados existentes | `GET /api/relatorios/disciplinas`, `/matriculas`, `/carga-horaria` | Relatórios exibidos |
| UC17 | Abrir/fechar período | Secretaria | Período cadastrado | `POST /api/periodos/{id}/abrir` / `/{id}/fechar` | Status muda; ao fechar aplica UC18 e UC19 |
| UC18 | Ativar/cancelar disciplinas | Sistema | Período sendo fechado | Conta matrículas `CONFIRMADA`: ≥ 3 → `ATIVA`, < 3 → `CANCELADA` | Status da disciplina definido |
| UC19 | Notificar cobrança | Sistema | Matrícula criada ou período fechado | `NotificacaoService.recalcular()` gera/atualiza a cobrança por aluno/período | `NotificacaoCobranca` `PENDENTE` |
| UC20 | Health check | Sistema/Front | — | `GET /api/status` (ping no MongoDB) | `api`/`mongodb` online/offline |

## Fluxos de Evento Críticos

| Cenário | Descrição |
| --- | --- |
| **Matrícula válida** | Aluno seleciona disciplinas dentro do período → regras atendidas → `CONFIRMADA` + cobrança |
| **Vagas esgotadas** | Disciplina com 60 confirmadas → `400` "A disciplina não possui mais vagas disponíveis" |
| **Limite de disciplinas** | 5ª obrigatória ou 3ª optativa → `400` com a mensagem do limite |
| **Disciplina cancelada** | Menos de 3 alunos ao fechar o período → `CANCELADA` |
| **Período fechado** | Tentativa de matricular/cancelar sem período `ABERTO` → `400` |
| **Credenciais inválidas** | Login com senha errada → `400`/`401` conforme o caso |
| **Acesso indevido** | Perfil sem permissão → `403` "Acesso negado" |

## Mapeamento com os Requisitos do Laboratório

| Requisito do enunciado | Caso de uso |
| --- | --- |
| Secretaria gera o currículo e mantém disciplinas, professores e alunos | UC12, UC13, UC14 |
| Curso tem nome, créditos e é constituído por disciplinas | UC12 |
| Aluno se matricula em 4 disciplinas (1ª opção) + 2 optativas | UC05 |
| Períodos para efetuar matrículas e cancelar matrículas anteriores | UC15, UC17, UC05, UC06 |
| Disciplina ativa apenas com ≥ 3 alunos ao final do período | UC18 |
| Máximo de 60 alunos por disciplina | UC13, UC05 |
| Notificação ao sistema de cobranças após a inscrição | UC19 |
| Professores consultam alunos matriculados por disciplina | UC09, UC10 |
| Todos os usuários têm senha e login | UC01, UC02 |

## Relacionamento com o Diagrama de Classes

| Caso de uso | Classes/serviços envolvidos |
| --- | --- |
| UC01–UC03 | `Usuario`, `Aluno`, `Professor`, `AuthService`, `JwtTokenProvider` |
| UC04–UC06 | `Disciplina`, `Matricula`, `PeriodoMatricula`, `MatriculaService` |
| UC07 | `Matricula`, `Disciplina`, `MatriculaService` |
| UC08 | `NotificacaoCobranca`, `NotificacaoService` |
| UC09–UC11 | `Professor`, `Disciplina`, `Matricula`, `DisciplinaService`, `MatriculaService` |
| UC12–UC16 | `Curso`, `Disciplina`, `Professor`, `Aluno`, `PeriodoMatricula`, `RelatorioService` |
| UC17–UC19 | `PeriodoMatricula`, `Disciplina`, `NotificacaoCobranca`, `PeriodoService`, `NotificacaoService` |

## Status de Implementação

| Caso de uso | Status |
| --- | --- |
| UC01 Login (JWT) | ✅ Implementado |
| UC02 Cadastro de aluno | ✅ Implementado |
| UC03 Perfil | ✅ Implementado |
| UC04 Disciplinas disponíveis | ✅ Implementado |
| UC05 Matrícula (4+2, 60 vagas) | ✅ Implementado |
| UC06 Cancelamento | ✅ Implementado |
| UC07 Histórico e notas | ✅ Implementado |
| UC08 Notificações | ✅ Implementado |
| UC09–UC11 Área do professor | ✅ Implementado |
| UC12–UC16 CRUDs e relatórios | ✅ Implementado |
| UC17 Fechar período + ativação | ✅ Implementado |
| UC18 Ativação/cancelamento de disciplinas | ✅ Implementado |
| UC19 Notificação de cobrança | ✅ Implementado |
| UC20 Health check | ✅ Implementado |

---

*Documento do DIAW Laboratório 03 — Sistema de Matrículas*
*Professor: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software — PUC Minas*
