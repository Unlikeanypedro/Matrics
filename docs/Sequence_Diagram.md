# Diagrama de Sequência - Processo de Matrícula

## Visão Geral

Este diagrama descreve o fluxo de interação entre os participantes do sistema (Aluno, Front-end, API, Banco de Dados, Professor e Secretaria) durante o processo de matrícula e as operações relacionadas.

## Cenário 1: Matrícula de Disciplinas pelo Aluno

```plantuml
@startuml
actor Aluno
participant Front as "Front-end React"
participant API as "Spring Boot API"
participant Mongo as "MongoDB Atlas"
participant Sec as "Sistema Cobrança"

Aluno -> Front: Acessa sistema e faz login
Front -> API: POST /api/auth/login (credenciais)
API -> Mongo: Verifica usuário e senha
Mongo --< API: Retorna usuário validado
API --< Front: JWT Token + dados usuário
Front --< Aluno: Login bem-sucedido

Aluno -> Front: Navega até disciplinas do período
Front -> API: GET /api/periodo/status
API -> Mongo: Consulta PeriodoMatricula ativo
Mongo --< API: Data início/fim e status
API --< Front: Status período (ativo/fechado)
Front --< Aluno: Mostra disciplinas disponíveis

Aluno -> Front: Seleciona 4 obrigatórias + 2 eletivas
Front -> API: POST /api/matricula (lista disciplinas)
API -> Mongo: Valida regras de negócio:
    1. Máx. 60 vagas por disciplina
    2. Mín. 3 alunos para manter disciplina ativa
API -> Mongo: Insere matrícula no banco
Mongo --< API: Matrícula confirmada
API -> Sec: Notificação nova matrícula (event/billing)
Sec --< API: Confirma recebimento
API --< Front: Status da matrícula
Front --< Aluno: Mensagem sucesso/cancelamento

alt Disciplina com 60 alunos
    API --< Front: Erro "vagas esgotadas"
    Front --< Aluno: Mostra mensagem de erro
end

alt Disciplina < 3 alunos no final
    API --< Front: Aviso "disciplina pode cancelar"
    Aluno -> Front: Confirma continuação
    Front -> API: Confirma matrícula mesmo assim
    API -> Mongo: Insere matrícula
    Mongo --< API: Confirmação
    API --< Front: Sucesso
    Front --< Aluno: Sucesso
end
@enduml
```

## Cenário 2: Professor consulta alunos matriculados

```plantuml
@startuml
actor Prof as "Professor"
participant Front as "Front-end React"
participant API as "Spring Boot API"
participant Mongo as "MongoDB Atlas"

Prof -> Front: Acessa painel de professor
Front -> API: GET /api/professor/disciplina/{id}/alunos
API -> Mongo: Retorna lista alunos matriculados
Mongo --< API: Dados das alunos
API --< Front: Dados da lista
Front --< Prof: Exibe alunos por disciplina
@enduml
```

## Cenário 3: Secretaria gera currículo

```plantuml
@startuml
actor Sec as "Secretaria"
participant Front as "Front-end React"
participant API as "Spring Boot API"
participant Mongo as "MongoDB Atlas"

Sec -> Front: Acessa painel de secretaria
Front -> API: GET /api/curso/{id}/disciplinas
API -> Mongo: Retorna disciplinas do curso
Mongo --< API: Lista de disciplinas
API --< Front: Dados das disciplinas
Front --< Sec: Estrutura do curso exibida
@enduml
```

## Fluxos de Evento Críticos

| Fluxo | Descrição |
|-------|-----------|
| **Matrícula Normal** | Aluno seleciona disciplinas → Validação de regras → Inscrição → Notificação cobrança |
| **Vagas Esgotadas** | Disciplina já tem 60 alunos → Erro "matrículas encerradas" |
| **Disciplina Cancelada** | No final do período, < 3 alunos → Disciplina cancelada |
| **Autenticação JWT** | Token enviado em header Authorization para todas requisições |
| **Roles Baseadas** | TipoUsuario: ADMIN, PROFESSOR, SECRETARIA, ALUNO |

## Tecnologias e Endpoints

| Componente | Tecnologia | Endpoint Principal |
|------------|------------|-------------------|
| Auth | Spring Security + JWT | POST /api/auth/login |
| Alunos | Spring Data MongoDB | GET/POST/PUT/DELETE /api/alunos |
| Matrículas | Spring MVC | POST /api/matricula |
| Período | Controller Customizado | GET /api/periodo/status |
| Professores | Controller Customizado | GET /api/professor/disciplina/{id}/alunos |
| Secretaria | Controller Customizado | GET /api/curso/{id}/disciplinas |

---

*Documento gerado para o DIAW Laboratório 03 - Sistema de Matriculas*
*Professora: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software*