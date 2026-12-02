package com.matriculas.controller;

import com.matriculas.model.dto.AuthDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.entity.Usuario;
import com.matriculas.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ResponseDTO<Usuario>> login(@RequestBody AuthDTO authDTO) {
        ResponseDTO<Usuario> response = authService.login(authDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PostMapping("/registrar")
    public ResponseEntity<ResponseDTO<Usuario>> registrar(@RequestBody AuthDTO authDTO) {
        ResponseDTO<Usuario> response = authService.registrar(authDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}