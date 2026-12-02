# Diagrama de Casos de Uso - Sistema de Matrículas

## Visão Geral

Este diagrama representa os casos de uso do Sistema de Matrículas, identificando os atores do sistema e suas interações com as funcionalidades oferecidas. Baseado nas exigências do DIAW Laboratório 03, o modelo captura os requisitos funcionais principais do sistema universitário.

## Atores do Sistema

| Ator | Descrição | Permissões Principais |
|------|-----------|----------------------|
| **ALUNO** | Estudante que se matricula em disciplinas | Realizar matrícula, cancelar matrícula, consultar histórico, acessar perfil |
| **PROFESSOR** | Docente que ministra disciplinas | Ver alunos matriculados, lançar notas, consultar carga horária |
| **SECRETARIA** | Equipe administrativa do curso | Gerar currículo, cadastrar cursos/disciplines, gerenciar vagas, gerenciar alunos |
| **ADMIN (Sistema)** | Administrador do sistema tecnológico | Gerenciar usuários, configurar períodos, definir regras de negócio |

## Casos de Uso Principais

### 1. MATRICULA_DE_ALUNO
- **Ator**: ALUNO
- **Pré-condição**: Usuário logado; Período de matrícula ativo
- **Fluxo Básico**:
  1. Aluno acessa disciplina do período
  2. Aluno seleciona 4 disciplinas obrigatórias + 2 eletivas
  3. Sistema valida regras (máx 60 vagas, mín. 3 alunos)
  4. Matrícula confirmada no sistema
  5. Sistema notifica cobranças
- **Pós-condição**: Aluno matriculado; Cobrança gerada
- **Fluxo Alternativo**: Disciplina cancelada se < 3 alunos no final do período

### 2. CONSULTAR_HISTÓRICO
- **Ator**: ALUNO
- **Fluxo**: Aluno acessa histórico; Sistema retorna disciplinas cursadas e notas

### 3. GERAR_CURRICULO
- **Ator**: SECRETARIA
- **Fluxo**: Secretaria gera currículo semestral; Sistema cadastra disciplinas; Professor cadastra carga horária

### 4. VER_ALUNOS_DISCIPLINA
- **Ator**: PROFESSOR
- **Fluxo**: Professor acessa disciplina; Sistema retorna lista de alunos matriculados

### 5. LOGIN_SISTEMA
- **Ator**: TODOS OS USUÁRIOS
- **Fluxo**: Usuário envia credenciais; Sistema autentica via JWT; Acesso concedido

## Tipologia de Ator

| Ator | Tipo | Responsabilidades |
|------|------|-------------------|
| ALUNO | Usuário final | Acessa disciplinas, realiza matrícula, consulta histórico |
| PROFESSOR | Papel docente | Visualiza alunos, lança notas, consulta carga horária |
| SECRETARIA | Papel administrativo | Gerencia curso, disciplinas, vagas, currículo |
| ADMIN | Sistema | Administração, configuração de parâmetros |

## Fluxos de Evento Críticos

| Cenário | Descrição |
|---------|-----------|
| **Matrícula Well-Formed** | Aluno seleciona 4+2 disciplinas, valida regras, sistema confirma |
| **Vagas Esgotadas** | Disciplina já tem 60 alunos → matrículas encerradas |
| **Disciplina Cancelada** | No final do período, < 3 alunos → disciplina inativa |
| **Credenciais Inválidas** | Acesso negado - login falha |
| **Sincronização Matrícula→Cobrança** | Matrícula → Notificação → Pagamento |

## Mapeamento com Requisitos do Laboratório

| Requisito LAB 03 | Caso de Uso Correspondente |
|------------------|---------------------------|
| Cursos têm nome, créditos, várias disciplinas | GERAR_CURRICULO |
| Alunos se matriculam em 4 obrigatórias + 2 eletivas | MATRICULA_DE_ALUNO |
| Disciplina ativa APENAS se ≥ 3 alunos | VALIDAÇÃO_INTERNA_MATRÍCULA |
| Máx. 60 alunos por disciplina | VALIDAÇÃO_VAGAS_DISIPLINA |
| Professores veem alunos matriculados | VER_ALUNOS_DISCIPLINA |
| Todos têm senhas para login | LOGIN_SISTEMA |
| Notificação de cobranças após matrícula | MATRICULA_DE_ALUNO (pós-condição) |
| Autenticação JWT obrigatória | LOGIN_SISTEMA |

## Relacionamento com Diagrama de Classes

O diagrama de casos de uso mapeia diretamente para o diagrama de classes:

| Caso de Uso | Classe(s) Envolvidas |
|-------------|---------------------|
| MATRICULA_DE_ALUNO | Aluno, Disciplina, Matricula, PeriodoMatricula |
| CONSULTAR_HISTÓRICO | Aluno, HistoricoAcademico (impl.) |
| GERAR_CURRICULO | Curso, Disciplina, Secretaria |
| VER_ALUNOS_DISCIPLINA | Professor, Disciplina, List<Aluno> |
| LOGIN_SISTEMA | Usuario, AuthService, JWT |

## Endpoints API Relacionados

| Caso de Uso | Método HTTP | Endpoint |
|-------------|-------------|----------|
| Login | POST | `/api/auth/login` |
| Realizar Matrícula | POST | `/api/matricula` |
| Cancelar Matrícula | DELETE | `/api/matricula/{id}` |
| Consultar Histórico | GET | `/api/aluno/historico` |
| Ver Alunos da Disciplina | GET | `/api/professor/disciplina/{id}/alunos` |
| Consultar Período | GET | `/api/periodo/status` |

---

## Prioridade e Status

| Caso de Uso | Prioridade | Status Implementação |
|-------------|-----------|---------------------|
| LOGIN_SISTEMA | Crítico | Pendente (Backend/Frontend) |
| MATRICULA_DE_ALUNO | Crítico | Pendente (Business Rule) |
| CONSULTAR_HISTÓRICO | Alto | Pendente |
| VER_ALUNOS_DISCIPLINA | Alto | Pendente |
| GERAR_CURRICULO | Médio | Pendente |

---

*Documento gerado para o DIAW Laboratório 03 - Sistema de Matriculas*
*Professora: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software*
*Metodologia: Casos de Uso para Especificação de Requisitos*