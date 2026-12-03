import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Acessibilidade from './Acessibilidade.jsx';

export default function Cabecalho({ frase, menu = false }) {
  const { pathname } = useLocation();

  return (
    <header>
      <img src="/logo.png" alt="Logo Training +50" className="logo" />

      {frase && <p>{frase}</p>}

      {menu && (
        <nav>
          {pathname !== '/home' && <Link to="/home">Início</Link>}
          {pathname !== '/treino' && <Link to="/treino">Meu treino</Link>}
          {pathname !== '/historico' && <Link to="/historico">Histórico</Link>}
          {pathname !== '/perfil' && <Link to="/perfil">Meu perfil</Link>}
        </nav>
      )}

      <Acessibilidade />
    </header>
  );
}