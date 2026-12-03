import React, { useState, useEffect } from 'react';

export default function Acessibilidade() {
  const [tamanho, setTamanho] = useState(
    Number(localStorage.getItem('tamanhoFonte')) || 100
  );
  const [escuro, setEscuro] = useState(
    localStorage.getItem('modoEscuro') === 'true'
  );

  useEffect(() => {
    document.documentElement.style.fontSize = tamanho + '%';
    document.body.classList.toggle('modo-escuro', escuro);
    localStorage.setItem('tamanhoFonte', tamanho);
    localStorage.setItem('modoEscuro', escuro);
  }, [tamanho, escuro]);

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
        onClick={() => setEscuro(!escuro)}
        aria-pressed={escuro}
      >
        {escuro ? '☀️ Modo claro' : '🌙 Modo escuro'}
      </button>
    </div>
  );
}