package com.matriculas;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MatriculasApplication {

    private static final Logger log = LoggerFactory.getLogger(MatriculasApplication.class);

    public static void main(String[] args) {
        verificarAmbienteDeDeploy();
        SpringApplication.run(MatriculasApplication.class, args);
    }

    /**
     * O Spring Boot não lê arquivos .env. Em plataformas como o Render as variáveis
     * precisam ser cadastradas no serviço; sem MONGODB_URI o app cairia no padrão
     * localhost:27017 e falharia com "Connection refused". Aqui falhamos cedo com
     * uma mensagem que explica o que configurar.
     */
    private static void verificarAmbienteDeDeploy() {
        boolean naPlataforma = System.getenv("RENDER") != null || System.getenv("DYNO") != null;
        String mongoUri = System.getenv("MONGODB_URI");

        if (naPlataforma && (mongoUri == null || mongoUri.isBlank())) {
            throw new IllegalStateException("""
                    MONGODB_URI não configurada neste ambiente.

                    O arquivo .env é apenas local e não é enviado no deploy. Cadastre as
                    variáveis no painel do serviço (Render > Environment):
                      MONGODB_URI   -> connection string do MongoDB Atlas
                      JWT_SECRET    -> chave longa e aleatória
                      CORS_ORIGINS  -> URL pública do front-end

                    Depois salve: o serviço reinicia sozinho.
                    """);
        }

        if (naPlataforma && mongoUri.contains("localhost")) {
            log.warn("MONGODB_URI aponta para localhost; em produção não existe MongoDB no container.");
        }
    }
}
