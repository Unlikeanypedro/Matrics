# Como executar o Sistema de Matrículas

> DIAW Laboratório 03 — Spring Boot + MongoDB + React/Vite.

## Pré-requisitos

- Java 17+ (o projeto compila com `release 17`; testado com JDK 25)
- Maven 3.9+
- Node.js 20+ e npm
- Docker (para subir o MongoDB local) **ou** uma connection string do MongoDB Atlas

## 1. Subir o MongoDB

Com Docker:

```bash
docker compose up -d
```

O container `matriculas-mongo` expõe `localhost:27017`. O backend usa por padrão
`mongodb://localhost:27017/sistema_matriculas`.

Sem Docker, use o Atlas e defina a variável `MONGODB_URI` antes de subir o backend:

```bash
export MONGODB_URI="mongodb+srv://usuario:senha@cluster.mongodb.net/sistema_matriculas"
```

> Em CPUs sem AVX, use `mongo:4.4` (já configurado no `docker-compose.yml`).
> As versões 5.0+ exigem AVX e podem não iniciar.

## 2. Backend

```bash
cd codigo/Back
mvn spring-boot:run
```

ou gere o jar:

```bash
cd codigo/Back
mvn -DskipTests package
java -jar target/sistema-matriculas-0.0.1-SNAPSHOT.jar
```

API em `http://localhost:8080`. Na primeira execução o `DataSeeder` popula o banco
(apenas se ainda não houver usuários).

Variáveis opcionais:

| Variável | Padrão |
|---|---|
| `MONGODB_URI` | `mongodb://localhost:27017/sistema_matriculas` |
| `JWT_SECRET` | `secret-key-matriculas-sistema-2026` |
| `JWT_EXPIRATION` | `86400000` (24h, em ms) |
| `CORS_ORIGINS` | `http://localhost:5173` |

## 3. Frontend

```bash
cd codigo/Front
npm install
npm run dev
```

Aplicação em `http://localhost:5173`. Para apontar para outra API, crie
`codigo/Front/.env` com:

```bash
VITE_API_URL=http://localhost:8080
```

## 4. Usuários de teste

Senha de todos: `123456`.

| Perfil | E-mail |
|---|---|
| Secretaria | `secretaria@pucminas.br` |
| Professor | `professor@pucminas.br` |
| Aluno | `aluno@pucminas.br` |
| Admin | `admin@pucminas.br` |
| Alunos extras | `aluno2@pucminas.br` … `aluno6@pucminas.br` |

O aluno principal começa **sem matrículas** para testar o fluxo de matrícula.
Os alunos extras já possuem as 4 disciplinas obrigatórias confirmadas, o que
popula o dashboard e os relatórios.

## 5. Roteiro rápido de teste

1. Entre como **aluno**: `/aluno/matricula` → selecione até 4 obrigatórias + 2 optativas → confirme.
2. Confira `/aluno/minhas-matriculas` e cancele uma matrícula.
3. Entre como **professor** → abra uma disciplina → lance notas.
4. Entre como **secretaria**:
   - CRUD de alunos, cursos, disciplinas, professores e períodos;
   - feche o período: disciplinas com menos de 3 alunos ficam `CANCELADA`,
     as demais `ATIVA`, e são geradas notificações de cobrança;
   - veja os relatórios de disciplinas, matrículas e carga horária.

## 6. Regras de negócio implementadas

- Máximo **4 disciplinas obrigatórias** e **2 optativas** por aluno/período.
- Máximo **60 vagas** por disciplina (padrão).
- Não permite matrícula duplicada, em período fechado ou em disciplina cancelada/encerrada.
- Ao fechar o período, disciplinas com **menos de 3** alunos confirmados são canceladas.
- Geração de cobrança por aluno ao matricular/fechar o período.

## 7. Reset do banco

Para voltar ao estado inicial do seed:

```bash
docker exec matriculas-mongo mongo sistema_matriculas --eval 'db.dropDatabase()'
# reinicie o backend para o DataSeeder rodar novamente
```

## Referências

- Contrato da API: [`API.md`](./API.md)
- Diagramas UML: [`Class_Diagram.md`](./Class_Diagram.md), [`Use_Case_Diagram.md`](./Use_Case_Diagram.md), [`Sequence_Diagram.md`](./Sequence_Diagram.md)
