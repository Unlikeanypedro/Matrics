package com.matriculas.config;

import io.swagger.v3.oas.annotations.OpenApi;
import io.swagger.v3.oas.annotations.OpenApiProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenApi apiInfo() {
        return new OpenApi()
                .info(new io.swagger.v3.oas.annotations.info.Info()
                        .title("Sistema de Matrículas API")
                        .description("API para o Sistema de Matrículas - DIAW Laboratório 03")
                        .version("1.0.0"))
                .addServersItem(new io.swagger.v3.oas.models.servers.Server()
                        .url("http://localhost:8080")
                        .description("Ambiente local"));
    }
}