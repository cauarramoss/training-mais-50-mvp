import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';
import { api } from '../services/api.js';

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    dataNascimento: '',
    sexo: '',
    senha: '',
    confirmarSenha: '',
  });
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  function atualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    if (form.senha !== form.confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    setCarregando(true);
    try {
      const novoUsuario = await api.cadastrarUsuario({
        nome: form.nome,
        telefone: form.telefone,
        dataNascimento: form.dataNascimento,
        sexo: form.sexo,
        senha: form.senha,
      });
      localStorage.setItem('usuario', JSON.stringify(novoUsuario));
      navigate('/anamnese');
    } catch (err) {
      setErro(err.message || 'Erro ao cadastrar usuário.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <Cabecalho frase="Crie sua conta" />
      <main>
        <section>
          <h2>Cadastro</h2>
          {erro && <p className="alerta-erro">{erro}</p>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome completo:</label>
            <input
              type="text"
              id="nome"
              placeholder="Digite seu nome completo"
              value={form.nome}
              onChange={(e) => atualizar('nome', e.target.value)}
              required
            />

            <label htmlFor="telefone">Telefone:</label>
            <input
              type="tel"
              id="telefone"
              placeholder="Digite seu telefone"
              value={form.telefone}
              onChange={(e) => atualizar('telefone', e.target.value)}
              required
            />

            <label htmlFor="dataNascimento">Data de nascimento:</label>
            <input
              type="date"
              id="dataNascimento"
              value={form.dataNascimento}
              onChange={(e) => atualizar('dataNascimento', e.target.value)}
              required
            />

            <label htmlFor="sexo">Sexo:</label>
            <select
              id="sexo"
              value={form.sexo}
              onChange={(e) => atualizar('sexo', e.target.value)}
              required
            >
              <option value="">Selecione</option>
              <option value="Feminino">Feminino</option>
              <option value="Masculino">Masculino</option>
              <option value="Outro">Outro / Prefiro não dizer</option>
            </select>

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              placeholder="Digite sua senha"
              value={form.senha}
              onChange={(e) => atualizar('senha', e.target.value)}
              required
            />

            <label htmlFor="confirmarSenha">Confirmar senha:</label>
            <input
              type="password"
              id="confirmarSenha"
              placeholder="Digite a senha novamente"
              value={form.confirmarSenha}
              onChange={(e) => atualizar('confirmarSenha', e.target.value)}
              required
            />

            <button type="submit" disabled={carregando}>
              {carregando ? 'Criando conta...' : 'Criar conta'}
            </button>
          </form>

          <p className="link-rodape">
            Já possui conta? <Link to="/">Voltar para o login</Link>
          </p>
        </section>
      </main>
    </>
  );
}