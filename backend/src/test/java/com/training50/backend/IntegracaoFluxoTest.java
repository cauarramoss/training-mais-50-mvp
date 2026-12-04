package com.training50.backend;

import com.training50.backend.model.Exercicio;
import com.training50.backend.model.Treino;
import com.training50.backend.model.Usuario;
import com.training50.backend.repository.ExercicioRepository;
import com.training50.backend.repository.TreinoRepository;
import com.training50.backend.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDate;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@Transactional // Reverte as alterações no MySQL após cada teste
class IntegracaoFluxoTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ExercicioRepository exercicioRepository;

    @Autowired
    private TreinoRepository treinoRepository;

    @BeforeEach
    void setup() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
    }

    @Test
    @DisplayName("Deve cadastrar usuário, realizar login e atualizar anamnese com sucesso")
    void deveExecutarFluxoCadastroLoginEAnamnese() throws Exception {
        String telefoneTeste = "88999990001";

        String novoUsuarioJson = """
                {
                  "nome": "Teste Integração",
                  "telefone": "%s",
                  "dataNascimento": "1968-05-20",
                  "sexo": "Masculino",
                  "senha": "123456"
                }
                """.formatted(telefoneTeste);

        // 1. Cadastro
        MvcResult cadastroResult = mockMvc.perform(post("/api/usuarios/cadastrar")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(novoUsuarioJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.nome").value("Teste Integração"))
                .andReturn();

        String respostaJson = cadastroResult.getResponse().getContentAsString();
        Matcher matcher = Pattern.compile("\"id\"\\s*:\\s*(\\d+)").matcher(respostaJson);
        matcher.find();
        long usuarioId = Long.parseLong(matcher.group(1));

        // 2. Tentativa de cadastro duplicado (Regressão de validação)
        mockMvc.perform(post("/api/usuarios/cadastrar")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(novoUsuarioJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erro").value("Telefone já cadastrado!"));

        // 3. Login com credenciais válidas
        String loginJson = """
                {
                  "telefone": "%s",
                  "senha": "123456"
                }
                """.formatted(telefoneTeste);

        mockMvc.perform(post("/api/usuarios/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(usuarioId));

        // 4. Atualização da Anamnese
        String anamneseJson = """
                {
                  "peso": 78.5,
                  "altura": 1.72,
                  "objetivo": "Mobilidade e equilíbrio",
                  "nivelExperiencia": "Iniciante",
                  "diasSemana": "3 dias",
                  "tempoDisponivel": "30 minutos",
                  "tipoExercicio": "Alongamento e força leve",
                  "limitacao": "Dor leve no joelho direito",
                  "observacao": "Prefere exercícios sem impacto"
                }
                """;

        mockMvc.perform(put("/api/usuarios/" + usuarioId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(anamneseJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.objetivo").value("Mobilidade e equilíbrio"))
                .andExpect(jsonPath("$.limitacao").value("Dor leve no joelho direito"));
    }

    @Test
    @DisplayName("Deve bloquear login com senha incorreta retornando HTTP 401")
    void deveRecusarLoginComSenhaInvalida() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Usuário Senha Teste");
        usuario.setTelefone("88999990002");
        usuario.setSenha("senhaCorreta");
        usuarioRepository.save(usuario);

        String credenciaisErradasJson = """
                {
                  "telefone": "88999990002",
                  "senha": "senhaErrada"
                }
                """;

        mockMvc.perform(post("/api/usuarios/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(credenciaisErradasJson))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.erro").value("Telefone ou senha inválidos!"));
    }

    @Test
    @DisplayName("Deve listar exercícios e concluir um treino no histórico do usuário")
    void deveListarExerciciosEConcluirTreino() throws Exception {
        // 1. Catálogo de exercícios
        mockMvc.perform(get("/api/exercicios"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());

        // 2. Prepara usuário e treino persistido para validar busca e conclusão
        Usuario usuario = new Usuario();
        usuario.setNome("Usuário Treino Teste");
        usuario.setTelefone("88999990003");
        usuario.setSenha("123456");
        usuario = usuarioRepository.save(usuario);

        List<Exercicio> exercicios = exercicioRepository.findAll();
        Treino treino = new Treino();
        treino.setUsuario(usuario);
        treino.setTitulo("Treino Funcional +50");
        treino.setFoco("Mobilidade");
        treino.setDataCriacao(LocalDate.now());
        treino.setConcluido(false);
        treino.setExercicios(exercicios.size() > 3 ? exercicios.subList(0, 3) : exercicios);
        treino = treinoRepository.save(treino);

        // 3. Busca treino de hoje
        mockMvc.perform(get("/api/treinos/hoje/" + usuario.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Treino Funcional +50"))
                .andExpect(jsonPath("$.concluido").value(false));

        // 4. Conclui treino e valida atualização no histórico
        mockMvc.perform(patch("/api/treinos/" + treino.getId() + "/concluir"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.concluido").value(true));

        mockMvc.perform(get("/api/treinos/usuario/" + usuario.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].concluido").value(true));
    }
}