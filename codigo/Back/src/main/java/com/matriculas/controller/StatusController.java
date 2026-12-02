package com.matriculas.controller;

import org.bson.Document;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Health check público: confirma que a API responde e que o MongoDB está acessível.
 * Usado pela página de erro do front-end.
 */
@RestController
@RequestMapping("/api/status")
public class StatusController {

    private final MongoTemplate mongoTemplate;

    public StatusController(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @GetMapping
    public Map<String, Object> status() {
        String mongodb = "offline";
        try {
            mongoTemplate.executeCommand(new Document("ping", 1));
            mongodb = "online";
        } catch (Exception ignored) {
            // mantém "offline"
        }

        Map<String, Object> resposta = new LinkedHashMap<>();
        resposta.put("api", "online");
        resposta.put("mongodb", mongodb);
        return resposta;
    }
}
