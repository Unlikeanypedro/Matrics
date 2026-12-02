# ==========================================================================
# Sistema de Matrículas — imagem do back-end (Spring Boot)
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
# O front-end (Vite/React) é estático: publique o `codigo/Front/dist` em
# Vercel/Netlify e aponte `VITE_API_URL` para a URL gerada pelo Render.
# ==========================================================================

# ------------------------------- BUILD ------------------------------------
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copia só o pom.xml primeiro para aproveitar o cache das dependências
COPY codigo/Back/pom.xml ./
RUN mvn -q -B dependency:go-offline

# Copia o código-fonte e gera o .jar (sem rodar testes)
COPY codigo/Back/src ./src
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
