package com.matriculas.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.AbstractMongoClientConfiguration;

import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.entity.Professor;
import com.matriculas.model.entity.Secretaria;
import com.matriculas.model.entity.Usuario;

import com.mongodb.client.MongoClients;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;

@Configuration
public class MongoConfig extends AbstractMongoClientConfiguration {

    @Value("${spring.data.mongodb.uri}")
    private String mongoUri;

    @Override
    public MongoClient mongoClient() {
        return MongoClients.create(mongoUri);
    }

    @Override
    public String getDatabaseName() {
        return "sistema_matriculas";
    }

    @Bean
    @Override
    public org.springframework.data.mongodb.core.MappingContext mappingContext() throws Exception {
        return super.mappingContext();
    }

    // Mapeamento de entidades
    @Override
    protected String getDocumentBasePackage() {
        return "com.matriculas.model.entity";
    }
}