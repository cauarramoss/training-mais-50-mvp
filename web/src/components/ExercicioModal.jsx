import React from 'react';
import { resolverUrlMidia } from '../services/api.js';

export default function ExercicioModal({ exercicio, onClose }) {
  if (!exercicio) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-topo">
          <h3>{exercicio.nome}</h3>
          <button type="button" className="btn-fechar-modal" onClick={onClose}>
            ✕ Fechar
          </button>
        </div>

        <div className="modal-gif-box">
          <img
            src={resolverUrlMidia(exercicio.videoUrl)}
            alt={`Demonstração de ${exercicio.nome}`}
          />
        </div>

        <div className="modal-detalhes">
          <p><strong>Categoria:</strong> {exercicio.categoria}</p>
          <p><strong>Séries / Duração:</strong> {exercicio.seriesRepeticoes}</p>
          <p><strong>Nível:</strong> {exercicio.nivel}</p>
          <p><strong>Contraindicação:</strong> {exercicio.contraIndicacao}</p>
          <p className="modal-descricao">{exercicio.descricao}</p>
        </div>
      </div>
    </div>
  );
}