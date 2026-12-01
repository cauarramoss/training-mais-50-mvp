package com.training50.backend.config;

import com.training50.backend.model.Exercicio;
import com.training50.backend.repository.ExercicioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ExercicioRepository exercicioRepository;

    private Exercicio criar(String nome, String series, String categoria, String nivel, String contraIndicacao, String arquivo, String instrucoes) {
        Exercicio ex = new Exercicio();
        ex.setNome(nome);
        ex.setSeries(series);
        ex.setCategoria(categoria);
        ex.setNivel(nivel);
        ex.setContraIndicacao(contraIndicacao);
        ex.setVideoUrl("http://192.168.0.5:8080/exercises/" + arquivo);
        ex.setInstrucoes(instrucoes);
        return ex;
    }

    @Override
    public void run(String... args) {
        if (exercicioRepository.count() == 0) {
            List<Exercicio> catalogo = List.of(
                    criar("Alongamento de Braços", "3 x 15s", "Mobilidade", "Iniciante", "nenhuma", "alongamento-bracos.gif",
                            "Eleve os braços lentamente acima da cabeça inspirando fundo e mantenha a postura reta sem forçar os ombros."),
                    criar("Agachamento na Cadeira", "3 x 10", "Pernas", "Iniciante", "joelho", "agachamento-cadeira.gif",
                            "Sente-se e levante-se de uma cadeira firme mantendo os pés afastados na largura dos ombros e o abdômen contraído."),
                    criar("Elevação de Calcanhar", "3 x 12", "Pernas", "Iniciante", "nenhuma", "elevacao-calcanhar.gif",
                            "Apoie as mãos no encosto de uma cadeira e suba na ponta dos pés devagar, fortalecendo as panturrilhas."),
                    criar("Rotação Suave de Ombros", "3 x 10", "Articulações", "Iniciante", "ombro", "rotacao-ombros.gif",
                            "Gire os ombros para trás em movimentos circulares lentos e amplos para aliviar tensões cervicais."),
                    criar("Marcha Estacionária Leve", "3 x 30s", "Cardio", "Iniciante", "nenhuma", "marcha-estacionaria.gif",
                            "Simule uma caminhada parada elevando levemente os joelhos em ritmo confortável e respirando continuamente."),
                    criar("Extensão de Joelhos Sentado", "3 x 10", "Força", "Iniciante", "joelho", "extensao-joelhos.gif",
                            "Sentado com a coluna apoiada na cadeira, estenda uma perna à frente de cada vez e retorne devagar."),
                    criar("Inclinação Lateral do Tronco", "3 x 10", "Mobilidade", "Iniciante", "coluna", "inclinacao-tronco.gif",
                            "Em pé com os pés afastados, incline suavemente o tronco para um lado e depois para o outro sem forçar a lombar."),
                    criar("Respiração Diafragmática e Postura", "3 x 20s", "Relaxamento", "Iniciante", "nenhuma", "respiracao-postura.gif",
                            "Sentado com a coluna ereta, inspire profundamente pelo nariz expandindo o abdômen e solte o ar devagar pela boca."),
                    criar("Flexão de Parede", "3 x 10", "Força", "Iniciante", "punho", "flexao-parede.gif",
                            "Apoie as palmas das mãos na parede na altura dos ombros, incline o tronco à frente e empurre de volta com controle."),
                    criar("Elevação Lateral de Braços", "3 x 12", "Força", "Iniciante", "ombro", "elevacao-lateral-bracos.gif",
                            "Com a coluna alinhada, eleve os braços lateralmente até a altura dos ombros e desça devagar."),
                    criar("Rosca Bíceps Sentado", "3 x 12", "Força", "Iniciante", "nenhuma", "rosca-biceps.gif",
                            "Sentado com os cotovelos junto ao tronco, flexione os braços trazendo as mãos em direção aos ombros."),
                    criar("Abdução Lateral de Pernas", "3 x 10", "Pernas", "Iniciante", "nenhuma", "abducao-perna.gif",
                            "Apoiado no encosto da cadeira, afaste uma perna para o lado mantendo o tronco reto e retorne com controle."),
                    criar("Equilíbrio Unipodal com Apoio", "3 x 15s", "Equilíbrio", "Intermediário", "equilibrio", "equilibrio-unipodal.gif",
                            "Próximo a uma cadeira para segurança, tire um pé do chão por alguns segundos mantendo o olhar fixo à frente."),
                    criar("Rotação Cervical Suave", "3 x 8", "Mobilidade", "Iniciante", "nenhuma", "rotacao-cervical.gif",
                            "Sentado confortavelmente, gire a cabeça lentamente para a direita e para a esquerda sem inclinar os ombros."),
                    criar("Abertura de Peito e Escápulas", "3 x 10", "Postura", "Iniciante", "ombro", "abertura-peito.gif",
                            "Com os cotovelos dobrados, abra os braços para trás aproximando as escápulas e expandindo o tórax."),
                    criar("Elevação Alternada de Joelhos Sentado", "3 x 12", "Cardio", "Iniciante", "nenhuma", "elevacao-joelho-sentado.gif",
                            "Sentado na cadeira com postura firme, eleve um joelho de cada vez como se estivesse marchando sentado."),
                    criar("Remada Sentada para Costas", "3 x 12", "Postura", "Iniciante", "nenhuma", "remada-sentada.gif",
                            "Estenda os braços à frente e puxe os cotovelos para trás fechando as escápulas para fortalecer as costas."),
                    criar("Inclinação de Quadril (Bom Dia)", "3 x 10", "Postura", "Intermediário", "coluna", "inclinacao-quadril.gif",
                            "Com os joelhos levemente flexionados e a coluna reta, projete o quadril para trás inclinando o tronco à frente."),
                    criar("Mobilidade de Punhos e Antebraços", "3 x 15s", "Articulações", "Iniciante", "punho", "mobilidade-punhos.gif",
                            "Com os braços apoiados confortavelmente, faça movimentos circulares lentos com os punhos nos dois sentidos."),
                    criar("Alongamento Posterior de Coxa Sentado", "3 x 15s", "Mobilidade", "Iniciante", "coluna", "alongamento-posterior.gif",
                            "Sentado na ponta da cadeira com uma perna estendida e calcanhar no chão, incline levemente o tronco à frente.")
            );

            exercicioRepository.saveAll(catalogo);
            System.out.println("✅ Catálogo expandido com " + catalogo.size() + " exercícios 50+ carregado no MySQL!");
        }
    }
}