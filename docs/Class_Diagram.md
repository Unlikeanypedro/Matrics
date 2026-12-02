# Diagrama de Classes - Sistema de Matrículas

## Visão Geral

Este diagrama representa a modelo de classes do Sistema de Matrículas desenvolvido para o DIAW Laboratório 03. O modelo segue a especificação do produto com entidades para Alunos, Cursos, Disciplinas e usuários do sistema, além das regras de negócio específicas do laboratório.

## Diagrama

```plaintext
+---------------------+       +---------------------+       +---------------------+
|         ALUNO       |       |        CURSO        |       |    DISIPLINA        |
+---------------------+       +---------------------+       +---------------------+
| - id: String        |       | - id: String        |       | - id: String        |
| - nome: String      |       | - nome: String      |       | - nome: String      |
| - email: String     |       | - codigo: String    |       | - codigo: String    |
| - senha: String     |       | - creditos: Integer |       | - creditos: Integer |
| - matriculas: List  |       | - disciplinas: List |       | - vagas: Integer    |
| - periodoMatricula:|       | + getDisciplinas(): |       | - matriculas: List  |
|   PeriodoMatricula  |       |   List<Disciplina>  |       +---------------------+
| - status: StatusMatricula |       +---------------------+
| + matricular(disciplina): void |                +---------------------+
| + cancelarMatricula(id): void  |                |      MATRICULA      |
| + getSituacaoDisciplina(): int |                +---------------------+
+---------------------+                | - id: String        |
                                       | - nota: Double      |
                                       | - status: StatusMatricula |
                                       +---------------------+
                                       | + calcularMedia(): Double

+---------------------+       +---------------------+
|   PROFESSOR         |       |  PERIODO_MATRICULA  |
+---------------------+       +---------------------+
| - id: String        |       | - id: String        |
| - nome: String      |       | - nome: String      |
| - email: String     |       | - dataInicio: Date  |
| - disciplinas: List |       | - dataFim: Date     |
+---------------------+       | - status: StatusPeriodo |
                                       +---------------------+
                                       | + estaAtivo(): boolean
                                       | + podeMatricular(): boolean

+---------------------------+
|   NOTIFICACAO_COBRANCA    |
+---------------------------+
| - id: String              |
| - aluno: Aluno            |
| - periodo: PeriodoMatricula|
| - valor: Double           |
| - status: String (pago/pendente) |
| + gerarNotificacao(aluno): void |
| + marcarComoPago(): void  |
+---------------------------+

+---------------------+
|    USUARIO          |
+---------------------+
| - id: String        |
| - nome: String      |
| - email: String     |
| - senha: String     |
| - tipo: TipoUsuario |
| + autenticar(senha): boolean |
| + ehProfessor(): boolean |
| + ehSecretaria(): boolean |
| + ehAluno(): boolean  |
+---------------------+

+---------------------+
|    TIPO_USUARIO     |
+---------------------+
| - VALUES: ADMIN, PROFESSOR, SECRETARIA, ALUNO |
+---------------------+
```

## Relacionamentos

| Relação | Cardinalidade | Descrição |
|---------|--------------|-----------|
| ALUNO -- MATRICULA | 0..n -- 1..n | Um aluno pode ter muitas matrículas |
| CURSO -- DISIPLINA | 1 -- n | Um curso tem muitas disciplinas |
| PROFESSOR -- DISIPLINA | 1 -- n | Um professor leciona muitas disciplinas |
| DISIPLINA -- MATRICULA | 1 -- 0..n | Uma disciplina tem muitas matrículas |
| DISIPLINA -- PERIODO_MATRICULA | 1 -- 1 | Uma disciplina pertence a um período |
| PERIODO_MATRICULA -- ALUNO | 1 -- n | Um período tem muitos alunos |
| ALUNO -- NOTIFICACAO_COBRANCA | 1 -- 1 | Um aluno tem uma notificação de cobrança |
| USUARIO -- ALUNO | 1 -- 1 | Um usuário pode ser um aluno |
| USUARIO -- PROFESSOR | 1 -- 1 | Um usuário pode ser um professor |
| USUARIO -- SECRETARIA | 1 -- 1 | Um usuário pode ser secretária |

## Regras de Negócio Representadas

1. **Disciplina Ativa**: Apenas se houver ≥ 3 alunos matriculados no final do período
2. **Disciplina Fechada**: Se vagas ≥ 60, matrículas encerradas
3. **Carga Horária do Aluno**: 4 disciplinas obrigatórias + 2 optativas
4. **Autenticação**: JWT com login obrigatório para todos os usuários
5. **Notificação de Cobrança**: Sistem notificado após matrícula

## Tecnologias Relacionadas

- **Backend**: Spring Boot 4.0.x, Java JDK 25, MongoDB Atlas
- **Frontend**: React + Vite
- **Autenticação**: JWT (JSON Web Token)
- **Banco de Dados**: MongoDB (NoSQL)

## Arquivos de Implementação Esperados

| Entidade | Arquivo Java |
|----------|--------------|
| Aluno | `Aluno.java` |
| Curso | `Curso.java` |
| Disciplina | `Disciplina.java` |
| Matricula | `Matricula.java` |
| PeriodoMatricula | `PeriodoMatricula.java` |
| NotificacaoCobranca | `NotificacaoCobranca.java` |
| Usuario | `Usuario.java` |
| TipoUsuario | `TipoUsuario.java` |
| StatusMatricula | `StatusMatricula.java` |
| StatusPeriodo | `StatusPeriodo.java` |

---

*Documento gerado para o DIAW Laboratório 03 - Sistema de Matriculas*
*Professora: João Paulo Carneiro Aramuni*
*Curso: Engenharia de Software*