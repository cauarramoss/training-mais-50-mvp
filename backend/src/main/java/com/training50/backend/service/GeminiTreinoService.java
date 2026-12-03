package com.training50.backend.service;

import com.training50.backend.model.Exercicio;
import com.training50.backend.model.Usuario;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.json.JsonParser;
import org.springframework.boot.json.JsonParserFactory;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class GeminiTreinoService {

    @Value("${gemini.api.key:}")
    private String apiKey;

    @Value("${gemini.api.model:gemini-2.5-flash}")
    private String model;

    private final RestTemplate restTemplate = new RestTemplate();
    private final JsonParser jsonParser = JsonParserFactory.getJsonParser();

    public record PlanoGeradoIA(String titulo, String foco, List<Exercicio> exercicios) {}

    public PlanoGeradoIA gerarPlanoPersonalizado(Usuario usuario, List<Exercicio> catalogo) {
        String limitacao = usuario.getLimitacao() != null ? usuario.getLimitacao().toLowerCase() : "";
        String objetivo = usuario.getObjetivo() != null ? usuario.getObjetivo() : "Mobilidade e Saúde";

        // 1. Filtra previamente apenas exercícios seguros para as limitações do usuário
        List<Exercicio> seguros = catalogo.stream()
                .filter(ex -> {
                    String contra = ex.getContraIndicacao() != null ? ex.getContraIndicacao().toLowerCase() : "nenhuma";
                    if (contra.equals("nenhuma") || limitacao.isEmpty()) return true;
                    return !limitacao.contains(contra);
                })
                .collect(Collectors.toList());

        if (seguros.isEmpty()) {
            seguros = catalogo;
        }

        // 2. Tenta gerar o treino via API do Gemini
        if (apiKey != null && !apiKey.isBlank() && !apiKey.equals("COLE_SUA_CHAVE_AQUI")) {
            try {
                return chamarGemini(usuario, seguros, objetivo);
            } catch (Exception e) {
                System.err.println("⚠️ Falha ao chamar Gemini API (usando fallback local): " + e.getMessage());
            }
        }

        // 3. Fallback local seguro caso fique sem internet ou sem chave configurada
        List<Exercicio> fallbackList = new ArrayList<>(seguros);
        Collections.shuffle(fallbackList);
        return new PlanoGeradoIA(
                "Treino Adaptado - " + objetivo,
                objetivo,
                fallbackList.stream().limit(5).collect(Collectors.toList())
        );
    }

    @SuppressWarnings("unchecked")
    private PlanoGeradoIA chamarGemini(Usuario usuario, List<Exercicio> seguros, String objetivo) {
        String listaExerciciosTexto = seguros.stream()
                .map(ex -> String.format("ID: %d | Nome: %s | Categoria: %s | Nível: %s | Contraindicação: %s",
                        ex.getId(), ex.getNome(), ex.getCategoria(), ex.getNivel(), ex.getContraIndicacao()))
                .collect(Collectors.joining("\n"));

        String prompt = """
                Você é um educador físico especialista em treinamento seguro para pessoas com 50 anos ou mais (Training+50).
                Analise a anamnese do aluno e selecione exatamente 5 exercícios da lista permitida abaixo que melhor atendam ao objetivo e respeitem suas limitações.

                ANAMNESE DO ALUNO:
                - Nome: %s
                - Data de Nascimento: %s
                - Sexo: %s
                - Peso: %s kg | Altura: %s m
                - Objetivo: %s
                - Nível de Experiência: %s
                - Dias por Semana: %s | Tempo Disponível: %s
                - Preferência de Exercício: %s
                - Limitações Físicas: %s
                - Observações: %s

                EXERCÍCIOS SEGUROS DISPONÍVEIS NO CATÁLOGO:
                %s

                Responda APENAS com um JSON válido, sem markdown e sem explicações extras, seguindo exatamente este formato:
                {
                  "titulo": "Título curto e motivador do treino (máx 45 caracteres)",
                  "foco": "Resumo curto do foco principal da sessão",
                  "exercicioIds": [1, 2, 3, 4, 5]
                }
                """.formatted(
                nvl(usuario.getNome()),
                nvl(usuario.getDataNascimento()),
                nvl(usuario.getSexo()),
                usuario.getPeso() != null ? usuario.getPeso() : "não informado",
                usuario.getAltura() != null ? usuario.getAltura() : "não informado",
                objetivo,
                nvl(usuario.getNivelExperiencia()),
                nvl(usuario.getDiasSemana()),
                nvl(usuario.getTempoDisponivel()),
                nvl(usuario.getTipoExercicio()),
                nvl(usuario.getLimitacao()),
                nvl(usuario.getObservacao()),
                listaExerciciosTexto
        );

        String url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + apiKey;

        Map<String, Object> body = Map.of(
                "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))),
                "generationConfig", Map.of(
                        "temperature", 0.4,
                        "responseMimeType", "application/json"
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String rawResponse = restTemplate.postForObject(url, new HttpEntity<>(body, headers), String.class);

        Map<String, Object> root = jsonParser.parseMap(rawResponse);
        List candidates = (List) root.get("candidates");
        Map content = (Map) ((Map) candidates.get(0)).get("content");
        List parts = (List) content.get("parts");
        String jsonText = String.valueOf(((Map) parts.get(0)).get("text")).trim();

        // Remove eventuais crases markdown caso venham na resposta
        if (jsonText.startsWith("```")) {
            jsonText = jsonText.replaceAll("^```json\\s*", "").replaceAll("^```\\s*", "").replaceAll("\\s*```$", "");
        }

        Map<String, Object> planoJson = jsonParser.parseMap(jsonText);
        String titulo = planoJson.get("titulo") != null ? String.valueOf(planoJson.get("titulo")) : "Treino IA - " + objetivo;
        String foco = planoJson.get("foco") != null ? String.valueOf(planoJson.get("foco")) : objetivo;

        Map<Long, Exercicio> mapaSeguros = seguros.stream()
                .collect(Collectors.toMap(Exercicio::getId, ex -> ex));

        List<Exercicio> escolhidos = new ArrayList<>();
        Object idsObj = planoJson.get("exercicioIds");
        if (idsObj instanceof List<?> idsList) {
            for (Object idItem : idsList) {
                if (idItem instanceof Number num) {
                    Exercicio encontrado = mapaSeguros.get(num.longValue());
                    if (encontrado != null && !escolhidos.contains(encontrado)) {
                        escolhidos.add(encontrado);
                    }
                }
            }
        }

        // Garante ao menos 5 exercícios caso a IA retorne menos
        if (escolhidos.size() < 4) {
            for (Exercicio ex : seguros) {
                if (!escolhidos.contains(ex)) {
                    escolhidos.add(ex);
                    if (escolhidos.size() == 5) break;
                }
            }
        }

        System.out.println("🤖 Treino personalizado gerado com sucesso pela API do Gemini para: " + usuario.getNome());
        return new PlanoGeradoIA(titulo, foco, escolhidos);
    }

    private String nvl(String valor) {
        return (valor != null && !valor.isBlank()) ? valor : "não informado";
    }
}