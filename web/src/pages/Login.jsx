import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';
import { api } from '../services/api.js';

export default function Login() {
  const navigate = useNavigate();
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const usuario = await api.login(telefone, senha);
      localStorage.setItem('usuario', JSON.stringify(usuario));
      navigate('/home');
    } catch (err) {
      setErro(err.message || 'Telefone ou senha inválidos.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <Cabecalho frase="Sua vida com mais movimento!" />
      <main>
        <section>
          <h2>Entrar</h2>
          {erro && <p className="alerta-erro">{erro}</p>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="telefone">Telefone:</label>
            <input
              type="tel"
              id="telefone"
              placeholder="Digite seu número de telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />

            <button type="submit" disabled={carregando}>
              {carregando ? 'ENTRANDO...' : 'ENTRAR'}
            </button>
          </form>

          <p className="link-rodape">
            Não possui cadastro? <Link to="/cadastro">Fazer cadastro</Link>
          </p>
        </section>
      </main>
    </>
  );
}