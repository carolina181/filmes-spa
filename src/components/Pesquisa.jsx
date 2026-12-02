import { useState } from 'react';
import './Pesquisa.css';

function Pesquisa({ onBuscar, onLimpar, termoAtual }) {
  const [termo, setTermo] = useState(termoAtual || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (termo.trim()) {
      onBuscar(termo.trim());
    }
  };

  const handleReset = () => {
    setTermo('');
    if (onLimpar) onLimpar();
  };

  return (
    <form className="pesquisa-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="pesquisa-input"
        placeholder="🔎 Pesquise por um filme..."
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
      />
      <button type="submit" className="pesquisa-btn">
        Pesquisar
      </button>
      {termoAtual && onLimpar && (
        <button type="button" className="pesquisa-limpar" onClick={handleReset}>
          Limpar
        </button>
      )}
    </form>
  );
}

export default Pesquisa;