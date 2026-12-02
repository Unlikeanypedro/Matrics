# Diagrama de Classes — Sistema de Matrículas

## Visão Geral

Modelo de classes do **Sistema de Matrículas** (DIAW · Laboratório 03). As classes correspondem
aos documentos persistidos no **MongoDB** (`com.matriculas.model.entity`), aos enums de domínio
(`com.matriculas.model.types`) e aos DTOs de entrada/saída (`com.matriculas.model.dto`).

> **Decisão de modelagem:** para simplificar a persistência no MongoDB, os relacionamentos são
> feitos por **referência de `id`** (`cursoId`, `professorId`, `alunoId`, ...), e não por objetos
> aninhados. Todas as entidades herdam `id` de `BaseEntity`. Os nomes exibidos na interface
> (`cursoNome`, `alunoNome`, `matricula`, ...) são montados nos DTOs pelos *services*.

## Diagrama

```mermaid
classDiagram
    direction LR

    class BaseEntity {
        +String id
    }

    class Usuario {
        +String nome
        +String email
        +String senha
        +TipoUsuario tipo
        +String alunoId
        +String professorId
    }

    class Aluno {
        +String usuarioId
        +String nome
        +String email
        +String matricula
        +String cursoId
        +Boolean ativo
    }

    class Professor {
        +String usuarioId
        +String nome
        +String email
    }

    class Curso {
        +String nome
        +Integer creditos
    }

    class Disciplina {
        +String nome
        +String codigo
        +Integer creditos
        +Integer vagas
        +String cursoId
        +String professorId
        +String periodoId
        +Boolean obrigatoria
        +StatusDisciplina status
    }

    class Matricula {
        +String alunoId
        +String disciplinaId
        +String periodoId
        +TipoMatricula tipo
        +Integer opcao
        +StatusMatricula status
        +Double nota
        +Instant dataMatricula
    }

    class PeriodoMatricula {
        +String nome
        +LocalDate dataInicio
        +LocalDate dataFim
        +StatusPeriodo status
    }

    class NotificacaoCobranca {
        +String alunoId
        +String periodoId
        +Double valor
        +StatusNotificacao status
        +String descricao
        +Instant dataGeracao
    }

    class TipoUsuario {
        <<enumeration>>
        ADMIN, PROFESSOR, SECRETARIA, ALUNO
    }

    class TipoMatricula {
        <<enumeration>>
        OBRIGATORIA, OPTATIVA
    }

    class StatusMatricula {
        <<enumeration>>
        PENDENTE, CONFIRMADA, CANCELADA
    }

    class StatusDisciplina {
        <<enumeration>>
        ATIVA, CANCELADA, ENCERRADA, AGUARDANDO
    }

    class StatusPeriodo {
        <<enumeration>>
        PLANEJADO, ABERTO, FECHADO
    }

    class StatusNotificacao {
        <<enumeration>>
        PENDENTE, PAGA
    }

    BaseEntity <|-- Usuario
    BaseEntity <|-- Aluno
    BaseEntity <|-- Professor
    BaseEntity <|-- Curso
    BaseEntity <|-- Disciplina
    BaseEntity <|-- Matricula
    BaseEntity <|-- PeriodoMatricula
    BaseEntity <|-- NotificacaoCobranca

    Usuario --> TipoUsuario
    Usuario "1" --> "0..1" Aluno : alunoId
    Usuario "1" --> "0..1" Professor : professorId

    Aluno "1" --> "0..1" Curso : cursoId
    Curso "1" --> "0..*" Disciplina : cursoId
    Professor "1" --> "0..*" Disciplina : professorId
    PeriodoMatricula "1" --> "0..*" Disciplina : periodoId

    Aluno "1" --> "0..*" Matricula : alunoId
    Disciplina "1" --> "0..*" Matricula : disciplinaId
    PeriodoMatricula "1" --> "0..*" Matricula : periodoId

    Aluno "1" --> "0..*" NotificacaoCobranca : alunoId
    PeriodoMatricula "1" --> "0..*" NotificacaoCobranca : periodoId

    Matricula --> TipoMatricula
    Matricula --> StatusMatricula
    Disciplina --> StatusDisciplina
    PeriodoMatricula --> StatusPeriodo
    NotificacaoCobranca --> StatusNotificacao
```

## Relacionamentos

| Relação | Cardinalidade | Descrição |
| --- | --- | --- |
| Usuário → Aluno | 1 → 0..1 | Usuário do tipo `ALUNO` tem um perfil de aluno (`usuarioId`) |
| Usuário → Professor | 1 → 0..1 | Usuário do tipo `PROFESSOR` tem um perfil de professor (`usuarioId`) |
| Aluno → Curso | n → 1 | Cada aluno pertence a um curso |
| Curso → Disciplina | 1 → n | Um curso é composto por várias disciplinas |
| Professor → Disciplina | 1 → n | Um professor pode ministrar várias disciplinas |
| Período → Disciplina | 1 → n | A disciplina é ofertada em um período de matrícula |
| Aluno → Matrícula | 1 → n | Um aluno possui várias matrículas (uma por disciplina/período) |
| Disciplina → Matrícula | 1 → n | Uma disciplina tem várias matrículas |
| Aluno → Notificação de Cobrança | 1 → n | Uma notificação por aluno/período a ser cobrado |
| Período → Notificação de Cobrança | 1 → n | Notificações geradas no período |

## Regras de Negócio Representadas

1. **Limite de disciplinas por aluno/período:** no máximo **4** `OBRIGATORIA` e **2** `OPTATIVA`
   com status `CONFIRMADA` (`MatriculaService.MAX_OBRIGATORIAS` / `MAX_OPTATIVAS`).
2. **Vagas:** `Disciplina.vagas` tem padrão **60**; ao atingir o total de `CONFIRMADA`, novas
   matrículas são recusadas (`MatriculaService.VAGAS_PADRAO`).
3. **Ativação da disciplina:** ao fechar o período, `PeriodoService` define `ATIVA` quando há
   **≥ 3** matrículas confirmadas e `CANCELADA` quando há menos.
4. **Período:** só permite matricular/cancelar com `PeriodoMatricula.status == ABERTO`.
5. **Duplicidade:** bloqueia matrícula repetida do mesmo aluno na mesma disciplina/período,
   exceto se a anterior estiver `CANCELADA`.
6. **Cobrança:** ao matricular e ao fechar o período, `NotificacaoService.recalcular()` gera/
   atualiza a `NotificacaoCobranca` (`PENDENTE` → `PAGA`).
7. **Autenticação:** `Usuario.senha` é armazenada com **BCrypt**; o login devolve um **JWT HS256**
   e as rotas são autorizadas por `tipo` (`@PreAuthorize`).

## Tecnologias Relacionadas

- **Back-end:** Java 17 (`java.version`), Spring Boot 3.4.1, Spring Data MongoDB, Spring Security + JWT
- **Front-end:** React 19 + Vite 8 (react-router-dom 7)
- **Banco de dados:** MongoDB (local via Docker ou MongoDB Atlas)

## Arquivos de Implementação

| Elemento | Arquivo |
| --- | --- |
| BaseEntity | [`codigo/Back/src/main/java/com/matriculas/model/entity/BaseEntity.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/BaseEntity.java) |
| Usuario | [`.../model/entity/Usuario.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Usuario.java) |
| Aluno | [`.../model/entity/Aluno.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Aluno.java) |
| Professor | [`.../model/entity/Professor.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Professor.java) |
| Curso | [`.../model/entity/Curso.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Curso.java) |
| Disciplina | [`.../model/entity/Disciplina.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Disciplina.java) |
| Matricula | [`.../model/entity/Matricula.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/Matricula.java) |
| PeriodoMatricula | [`.../model/entity/PeriodoMatricula.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/PeriodoMatricula.java) |
| NotificacaoCobranca | [`.../model/entity/NotificacaoCobranca.java`](../codigo/Back/src/main/java/com/matriculas/model/entity/NotificacaoCobranca.java) |
| Enums (`TipoUsuario`, `TipoMatricula`, `StatusMatricula`, `StatusDisciplina`, `StatusPeriodo`, `StatusNotificacao`) | [`.../model/types/`](../codigo/Back/src/main/java/com/matriculas/model/types) |
| DTOs | [`.../model/dto/`](../codigo/Back/src/main/java/com/matriculas/model/dto) |

---

*Documento do DIAW Laboratório 03 — Sistema de Matrículas*
*Professor: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software — PUC Minas*
