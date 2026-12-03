import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';
import ExercicioModal from '../components/ExercicioModal.jsx';
import { api, resolverUrlMidia } from '../services/api.js';

export default function Treino() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  const [treino, setTreino] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [exercicioSelecionado, setExercicioSelecionado] = useState(null);
  const [finalizando, setFinalizando] = useState(false);

  useEffect(() => {
    carregarTreino();
  }, []);

  async function carregarTreino() {
    setCarregando(true);
    try {
      const dados = await api.buscarTreinoHoje(usuario.id);
      if (dados && dados.id) {
        setTreino(dados);
      } else {
        setTreino(null);
      }
    } catch {
      setTreino(null);
    } finally {
      setCarregando(false);
    }
  }

  async function handleConcluirTreino() {
    if (!treino) return;
    setFinalizando(true);
    try {
      const atualizado = await api.concluirTreino(treino.id);
      setTreino(atualizado);
      alert('Parabéns! Treino concluído e salvo no seu histórico! 🎉');
      navigate('/historico');
    } catch (err) {
      alert(err.message || 'Erro ao concluir treino.');
    } finally {
      setFinalizando(false);
    }
  }

  return (
    <>
      <Cabecalho frase="Meu treino personalizado" menu />
      <main>
        <section>
          {carregando ? (
            <p>Carregando seu treino...</p>
          ) : !treino ? (
            <div>
              <h2>Nenhum treino gerado ainda</h2>
              <p>Volte ao início e toque em "Gerar meu treino com IA" para começar!</p>
              <button
                type="button"
                className="botao-treino"
                onClick={() => navigate('/home')}
              >
                Ir para o Início
              </button>
            </div>
          ) : (
            <div>
              <h2>{treino.titulo}</h2>
              <p><strong>Foco:</strong> {treino.foco}</p>
              <p>
                <strong>Status:</strong>{' '}
                {treino.concluido ? '✅ Concluído' : '⏳ Em andamento'}
              </p>

              <div className="lista-exercicios">
                {(treino.exercicios || []).map((ex, index) => (
                  <article key={ex.id} className="card-exercicio">
                    <img
                      src={resolverUrlMidia(ex.videoUrl)}
                      alt={ex.nome}
                      className="thumb-exercicio"
                      onClick={() => setExercicioSelecionado(ex)}
                    />
                    <div className="info-exercicio">
                      <h3>{index + 1}. {ex.nome}</h3>
                      <p><strong>Categoria:</strong> {ex.categoria}</p>
                      <p><strong>Séries:</strong> {ex.seriesRepeticoes}</p>
                      <button
                        type="button"
                        className="btn-ver-gif"
                        onClick={() => setExercicioSelecionado(ex)}
                      >
                        ▶ Ver demonstração
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {!treino.concluido && (
                <button
                  type="button"
                  className="botao-treino"
                  onClick={handleConcluirTreino}
                  disabled={finalizando}
                >
                  {finalizando ? 'Finalizando...' : '✅ Finalizar Treino'}
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      <ExercicioModal
        exercicio={exercicioSelecionado}
        onClose={() => setExercicioSelecionado(null)}
      />
    </>
  );
}