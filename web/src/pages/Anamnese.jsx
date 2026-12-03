import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';
import { api } from '../services/api.js';

export default function Anamnese() {
  const navigate = useNavigate();
  const usuarioSalvo = JSON.parse(localStorage.getItem('usuario') || '{}');

  const [form, setForm] = useState({
    peso: usuarioSalvo.peso || '',
    altura: usuarioSalvo.altura || '',
    objetivo: usuarioSalvo.objetivo || '',
    nivelExperiencia: usuarioSalvo.nivelExperiencia || '',
    diasSemana: usuarioSalvo.diasSemana || '',
    tempoDisponivel: usuarioSalvo.tempoDisponivel || '',
    tipoExercicio: usuarioSalvo.tipoExercicio || '',
    limitacao: usuarioSalvo.limitacao || '',
    observacao: usuarioSalvo.observacao || '',
  });
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  function atualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const payload = {
        ...form,
        peso: parseFloat(String(form.peso).replace(',', '.')),
        altura: parseFloat(String(form.altura).replace(',', '.')),
      };

      const atualizado = await api.salvarAnamnese(usuarioSalvo.id, payload);
      localStorage.setItem('usuario', JSON.stringify(atualizado));
      navigate('/home');
    } catch (err) {
      setErro(err.message || 'Erro ao salvar anamnese.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <Cabecalho frase="Conhecendo você" menu={Boolean(usuarioSalvo.objetivo)} />
      <main>
        <section>
          <h2>Anamnese</h2>
          <p className="subtitulo-secao">
            Essas informações serão utilizadas pela Inteligência Artificial para personalizar seu treino com segurança.
          </p>

          {erro && <p className="alerta-erro">{erro}</p>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="peso">Peso (kg)</label>
            <input
              type="text"
              id="peso"
              placeholder="Ex: 75"
              inputMode="decimal"
              value={form.peso}
              onChange={(e) => atualizar('peso', e.target.value)}
              required
            />

            <label htmlFor="altura">Altura (m)</label>
            <input
              type="text"
              id="altura"
              placeholder="Ex: 1.65"
              inputMode="decimal"
              value={form.altura}
              onChange={(e) => atualizar('altura', e.target.value)}
              required
            />

            <label htmlFor="objetivo">Qual seu objetivo?</label>
            <select
              id="objetivo"
              value={form.objetivo}
              onChange={(e) => atualizar('objetivo', e.target.value)}
              required
            >
              <option value="">Selecione seu objetivo</option>
              <option value="Emagrecimento e Saúde">Diminuir alguns quilinhos.</option>
              <option value="Fortalecimento Muscular">Ganhar força e massa muscular.</option>
              <option value="Mobilidade e Disposição">Apenas melhorar minha disposição e/ou saúde.</option>
              <option value="Saúde Geral">Não sei ainda.</option>
            </select>

            <label htmlFor="nivel">Qual seu nível de experiência?</label>
            <select
              id="nivel"
              value={form.nivelExperiencia}
              onChange={(e) => atualizar('nivelExperiencia', e.target.value)}
              required
            >
              <option value="">Selecione seu nível</option>
              <option value="Iniciante">Iniciante - Não sei nem por onde começar.</option>
              <option value="Intermediário">Intermediário - Sei algumas coisas.</option>
              <option value="Avançado">Avançado - Já conheço tudo!</option>
            </select>

            <label htmlFor="frequencia">Quantos dias por semana você pretende treinar?</label>
            <select
              id="frequencia"
              value={form.diasSemana}
              onChange={(e) => atualizar('diasSemana', e.target.value)}
              required
            >
              <option value="">Selecione</option>
              <option value="1 vez por semana">1 vez por semana</option>
              <option value="2 ou 3 vezes por semana">2 ou 3 vezes por semana</option>
              <option value="4 ou 5 vezes por semana">4 ou 5 vezes por semana</option>
              <option value="6 ou 7 vezes por semana">6 ou 7 vezes por semana</option>
            </select>

            <label htmlFor="duracao">Quanto tempo você tem disponível por treino?</label>
            <select
              id="duracao"
              value={form.tempoDisponivel}
              onChange={(e) => atualizar('tempoDisponivel', e.target.value)}
              required
            >
              <option value="">Selecione</option>
              <option value="Até 15 minutos">Até 15 minutos</option>
              <option value="Até 30 minutos">Até 30 minutos</option>
              <option value="Até 45 minutos">Até 45 minutos</option>
              <option value="Até 1 hora">Até 1 hora</option>
              <option value="Mais de 1 hora">Mais de 1 hora</option>
            </select>

            <label htmlFor="preferencia">Que tipo de exercício você prefere?</label>
            <select
              id="preferencia"
              value={form.tipoExercicio}
              onChange={(e) => atualizar('tipoExercicio', e.target.value)}
              required
            >
              <option value="">Selecione</option>
              <option value="Cardio leve">Prefiro fazer um cardio apenas</option>
              <option value="Alongamento e mobilidade">Prefiro fazer apenas alongamento e mobilidade</option>
              <option value="Misto">Gosto de fazer tudo</option>
              <option value="Sem preferência">Não tenho preferência</option>
            </select>

            <label htmlFor="limitacoes">
              Você possui alguma limitação física ou restrição para realizar exercícios? (ex: joelho, ombro, coluna, equilíbrio)
            </label>
            <textarea
              id="limitacoes"
              rows="3"
              placeholder="Descreva aqui (ou deixe em branco se não houver):"
              value={form.limitacao}
              onChange={(e) => atualizar('limitacao', e.target.value)}
            />

            <label htmlFor="observacoes">Gostaria de descrever alguma outra observação?</label>
            <textarea
              id="observacoes"
              rows="3"
              placeholder="Digite aqui:"
              value={form.observacao}
              onChange={(e) => atualizar('observacao', e.target.value)}
            />

            <button type="submit" disabled={carregando}>
              {carregando ? 'Salvando...' : 'Continuar'}
            </button>
          </form>
        </section>
      </main>
    </>
  );
}