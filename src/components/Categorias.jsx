import './Categorias.css';

const GENEROS_DISPONIVEIS = [
  { label: 'Todos', valor: 'Todos' },
  { label: 'Ação', valor: 'Action' },
  { label: 'Aventura', valor: 'Adventure' },
  { label: 'Animação', valor: 'Animation' },
  { label: 'Comédia', valor: 'Comedy' },
  { label: 'Drama', valor: 'Drama' },
  { label: 'Romance', valor: 'Romance' },
  { label: 'Ficção científica', valor: 'Sci-Fi' }
];

function Categorias({ categoriaAtiva, onSelecionarCategoria }) {
  return (
    <div className="categorias-secao">
      <h2 className="categorias-titulo">Explore por categorias</h2>
      <div className="categorias-container">
        {GENEROS_DISPONIVEIS.map((cat) => (
          <button
            key={cat.valor}
            type="button"
            className={`categoria-btn ${categoriaAtiva === cat.valor ? 'ativa' : ''}`}
            onClick={() => onSelecionarCategoria(cat.valor)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categorias;