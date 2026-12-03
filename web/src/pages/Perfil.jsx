import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho.jsx';

export default function Perfil() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  function handleSair() {
    localStorage.removeItem('usuario');
    navigate('/');
  }

  return (
    <>
      <Cabecalho frase="Meu perfil" menu />
      <main>
        <section>
          <h2>Informações pessoais</h2>
          <p><strong>Nome:</strong> {usuario.nome || 'Não informado'}</p>
          <p><strong>Data de nascimento:</strong> {usuario.dataNascimento || 'Não informado'}</p>
          <p><strong>Sexo:</strong> {usuario.sexo || 'Não informado'}</p>
          <p><strong>Telefone:</strong> {usuario.telefone || 'Não informado'}</p>
        </section>

        <section>
          <h2>Informações da Anamnese</h2>
          <p><strong>Peso:</strong> {usuario.peso ? `${usuario.peso} kg` : 'Não informado'}</p>
          <p><strong>Altura:</strong> {usuario.altura ? `${usuario.altura} m` : 'Não informado'}</p>
          <p><strong>Objetivo:</strong> {usuario.objetivo || 'Não informado'}</p>
          <p><strong>Nível:</strong> {usuario.nivelExperiencia || 'Não informado'}</p>
          <p><strong>Treinos por semana:</strong> {usuario.diasSemana || 'Não informado'}</p>
          <p><strong>Duração por treino:</strong> {usuario.tempoDisponivel || 'Não informado'}</p>
          <p><strong>Preferência de exercícios:</strong> {usuario.tipoExercicio || 'Não informado'}</p>
          <p><strong>Limitações ou restrições:</strong> {usuario.limitacao || 'Nenhuma informada'}</p>
        </section>

        <section className="perfil">
          <h2>Configurações do perfil</h2>
          <div className="botoes-perfil">
            <button type="button" onClick={() => navigate('/anamnese')}>
              Atualizar Anamnese
            </button>
          </div>
        </section>

        <section>
          <h2>Sair da conta</h2>
          <button type="button" className="btn-perfil" onClick={handleSair}>
            Sair da conta
          </button>
        </section>
      </main>
    </>
  );
}