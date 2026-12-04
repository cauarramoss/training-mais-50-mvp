import React, { useState, useEffect } from 'react';

export default function Acessibilidade() {
  const [tamanho, setTamanho] = useState(
    Number(localStorage.getItem('tamanhoFonte')) || 100
  );
  const [claro, setClaro] = useState(
    localStorage.getItem('modoClaro') === 'true'
  );

  useEffect(() => {
    document.documentElement.style.fontSize = tamanho + '%';
    document.body.classList.toggle('modo-claro', claro);
    localStorage.setItem('tamanhoFonte', tamanho);
    localStorage.setItem('modoClaro', claro);
  }, [tamanho, claro]);

  return (
    <div className="acessibilidade">
      <button
        type="button"
        onClick={() => setTamanho((ant) => Math.max(ant - 10, 100))}
        disabled={tamanho <= 100}
        aria-label="Diminuir tamanho das letras"
      >
        A−
      </button>

      <button
        type="button"
        onClick={() => setTamanho((ant) => Math.min(ant + 10, 200))}
        disabled={tamanho >= 200}
        aria-label="Aumentar tamanho das letras"
      >
        A+
      </button>

      <button
        type="button"
        onClick={() => setClaro(!claro)}
        aria-pressed={claro}
      >
        {claro ? '🌙 Modo escuro' : '☀️ Modo claro'}
      </button>
    </div>
  );
}