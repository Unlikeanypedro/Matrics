package com.matriculas.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.matriculas.model.entity.Usuario;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;

@Component
public class JwtTokenProvider {

    private static final String HEADER_JSON = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
    private static final Base64.Encoder ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder DECODER = Base64.getUrlDecoder();

    private final ObjectMapper objectMapper;
    private final String secret;
    private final long expiration;

    public JwtTokenProvider(ObjectMapper objectMapper,
                            @Value("${jwt.secret}") String secret,
                            @Value("${jwt.expiration}") long expiration) {
        this.objectMapper = objectMapper;
        this.secret = secret;
        this.expiration = expiration;
    }

    public String gerarToken(Usuario usuario) {
        try {
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("sub", usuario.getEmail());
            payload.put("tipo", usuario.getTipo() != null ? usuario.getTipo().name() : null);
            payload.put("uid", usuario.getId());
            payload.put("exp", System.currentTimeMillis() + expiration);

            String header = ENCODER.encodeToString(HEADER_JSON.getBytes(StandardCharsets.UTF_8));
            String body = ENCODER.encodeToString(objectMapper.writeValueAsBytes(payload));
            String conteudo = header + "." + body;
            String assinatura = assinar(conteudo);
            return conteudo + "." + assinatura;
        } catch (Exception ex) {
            throw new IllegalStateException("Não foi possível gerar o token JWT", ex);
        }
    }

    public String getEmail(String token) {
        JsonNode payload = lerPayloadValido(token);
        if (payload == null || !payload.hasNonNull("sub")) {
            return null;
        }
        return payload.get("sub").asText();
    }

    public String getTipo(String token) {
        JsonNode payload = lerPayloadValido(token);
        if (payload == null || !payload.hasNonNull("tipo")) {
            return null;
        }
        return payload.get("tipo").asText();
    }

    public boolean validarToken(String token) {
        return lerPayloadValido(token) != null;
    }

    private JsonNode lerPayloadValido(String token) {
        if (token == null || token.isBlank()) {
            return null;
        }
        try {
            String[] partes = token.split("\\.");
            if (partes.length != 3) {
                return null;
            }
            String conteudo = partes[0] + "." + partes[1];
            String assinaturaEsperada = assinar(conteudo);
            if (!MessageDigest.isEqual(assinaturaEsperada.getBytes(StandardCharsets.UTF_8),
                    partes[2].getBytes(StandardCharsets.UTF_8))) {
                return null;
            }
            byte[] payloadBytes = DECODER.decode(partes[1]);
            JsonNode payload = objectMapper.readTree(payloadBytes);
            if (!payload.hasNonNull("exp")) {
                return null;
            }
            long exp = payload.get("exp").asLong();
            if (exp < System.currentTimeMillis()) {
                return null;
            }
            return payload;
        } catch (Exception ex) {
            return null;
        }
    }

    private String assinar(String conteudo) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] assinatura = mac.doFinal(conteudo.getBytes(StandardCharsets.UTF_8));
        return ENCODER.encodeToString(assinatura);
    }
}
