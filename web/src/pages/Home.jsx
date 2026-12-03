import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';
import { api } from '../services/api.js';

export default function Home() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState('');

  async function handleGerarTreinoIA() {
    setErro('');
    setGerando(true);
    try {
      await api.gerarTreinoIA(usuario.id);
      navigate('/treino');
    } catch (err) {
      setErro(err.message || 'Não foi possível gerar seu treino agora.');
    } finally {
      setGerando(false);
    }
  }

  return (
    <>
      <Cabecalho menu />
      <main>
        <section className="boas-vindas">
          <h2>Olá, {usuario.nome || 'usuário'}!</h2>
          <p className="msg-home">💚 Vamos cuidar da sua saúde hoje?</p>

          <img
            src="/treino1.jpg"
            alt="Pessoas praticando exercícios físicos"
            className="imagem-treino"
          />

          <p><strong>Criar treino com Inteligência Artificial</strong></p>
          <p>Toque abaixo para a IA montar um treino seguro e adaptado para o seu corpo!</p>

          {erro && <p className="alerta-erro">{erro}</p>}

          <button
            type="button"
            className="botao-treino"
            onClick={handleGerarTreinoIA}
            disabled={gerando}
          >
            {gerando ? '🤖 Gerando treino personalizado...' : '✨ Gerar meu treino com IA'}
          </button>
        </section>

        <section className="dica-saude">
          <h3>DICA DE SAÚDE 💪</h3>
          <p>
            Respeite seus limites, mantenha-se hidratado e pratique exercícios regularmente. 💚
          </p>
        </section>
      </main>
    </>
  );
}