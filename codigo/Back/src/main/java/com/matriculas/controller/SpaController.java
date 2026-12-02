package com.matriculas.controller;

import org.springframework.boot.autoconfigure.condition.ConditionalOnResource;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Entrega o front-end React (compilado no Dockerfile para {@code classpath:/static})
 * nas rotas da SPA. O React Router assume a navegação a partir do index.html.
 *
 * Só é registrado quando o build do front está presente na imagem — no
 * desenvolvimento local o Vite continua servindo a interface na porta 5173.
 */
@Controller
@ConditionalOnResource(resources = "classpath:/static/index.html")
public class SpaController {

    @GetMapping({
            "/",
            "/login",
            "/register",
            "/recuperar-senha",
            "/403",
            "/404",
            "/erro",
            "/aluno", "/aluno/**",
            "/professor", "/professor/**",
            "/secretaria", "/secretaria/**"
    })
    public String index() {
        return "forward:/index.html";
    }
}
