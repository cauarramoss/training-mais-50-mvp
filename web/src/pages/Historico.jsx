import React, { useEffect, useState } from 'react';
import Cabecalho from '../components/Cabecalho.jsx';
import { api } from '../services/api.js';

export default function Historico() {
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  const [treinos, setTreinos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    api
      .listarHistoricoTreinos(usuario.id)
      .then((lista) => setTreinos(Array.isArray(lista) ? lista : []))
      .catch(() => setTreinos([]))
      .finally(() => setCarregando(false));
  }, [usuario.id]);

  return (
    <>
      <Cabecalho frase="Histórico de treinos" menu />
      <main>
        <section>
          <h2>Histórico de treinos</h2>
          <p>Aqui você acompanha os treinos personalizados gerados para você!</p>
        </section>

        <section>
          <h2>Treinos registrados ({treinos.length})</h2>

          {carregando ? (
            <p>Carregando histórico...</p>
          ) : treinos.length === 0 ? (
            <p>Você ainda não possui treinos registrados.</p>
          ) : (
            <div className="lista-historico">
              {treinos.map((t) => (
                <article key={t.id} className="card-historico">
                  <h3>{t.titulo}</h3>
                  <p><strong>Foco:</strong> {t.foco}</p>
                  <p><strong>Data:</strong> {t.dataCriacao}</p>
                  <p>
                    <strong>Status:</strong>{' '}
                    {t.concluido ? '✅ Concluído' : '⏳ Pendente'}
                  </p>
                  <p>
                    <strong>Exercícios:</strong>{' '}
                    {(t.exercicios || []).map((e) => e.nome).join(', ')}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}