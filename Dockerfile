# ==========================================================================
# Sistema de Matrículas — imagem única (front-end + back-end)
#
# O contexto de build é a RAIZ do repositório (o Render usa a raiz por padrão):
#
#   docker build -t sistema-matriculas .
#   docker run -p 8080:8080 \
#     -e MONGODB_URI="mongodb+srv://..." \
#     -e JWT_SECRET="..." \
#     -e CORS_ORIGINS="https://seu-front.vercel.app" \
#     sistema-matriculas
#
# A imagem compila o React/Vite e copia o `dist` para dentro do jar do Spring
# Boot. Assim a mesma URL serve a interface (/) e a API (/api/*). Se preferir
# publicar o front separadamente (Vercel/Netlify), use `codigo/Back/Dockerfile`.
# ==========================================================================

# --------------------------- FRONT-END (build) ----------------------------
FROM node:22-alpine AS front

WORKDIR /front

# package-lock garante build reprodutível
COPY codigo/Front/package.json codigo/Front/package-lock.json ./
RUN npm ci

COPY codigo/Front/ ./

# Build "same-origin": as chamadas viram /api/... no próprio domínio.
# (process.env tem prioridade sobre codigo/Front/.env, que nem é copiado)
ENV VITE_API_URL=/
RUN npm run build

# ------------------------------ BACK-END ---------------------------------
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copia só o pom.xml primeiro para aproveitar o cache das dependências
COPY codigo/Back/pom.xml ./
RUN mvn -q -B dependency:go-offline

# Copia o código-fonte e o front já compilado
COPY codigo/Back/src ./src
COPY --from=front /front/dist ./src/main/resources/static
RUN mvn -q -B clean package -DskipTests

# ------------------------------ EXECUÇÃO ----------------------------------
FROM eclipse-temurin:17-jre

WORKDIR /app

# Executa sem root
RUN groupadd --system app && useradd --system --gid app app

COPY --from=build /app/target/*.jar app.jar
RUN chown -R app:app /app

USER app

ENV PORT=8080
EXPOSE 8080

# O Render injeta a variável PORT; localmente o padrão é 8080.
# MaxRAMPercentage mantém a JVM dentro dos 512 MB do plano gratuito.
ENTRYPOINT ["sh", "-c", "exec java -XX:MaxRAMPercentage=75 -Djava.security.egd=file:/dev/./urandom -jar /app/app.jar --server.port=${PORT:-8080}"]
