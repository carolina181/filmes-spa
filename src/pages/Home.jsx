import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { carregarVitrineFilmes } from '../services/omdbApi.js';
import { carregarVitrineFilmes } from '../services/omdbApi.js';
import Banner from '../components/Banner.jsx';
import Pesquisa from '../components/Pesquisa.jsx';
import Categorias from '../components/Categorias.jsx';
import ListaFilmes from '../components/ListaFilmes.jsx';
import './Home.css';

function Home() {
  const [vitrine, setVitrine] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const carregarDadosHome = async () => {
      try {
        setCarregando(true);
        setErro('');
        const filmesVitrine = await carregarVitrineFilmes();
        setVitrine(filmesVitrine);
      } catch (err) {
        setErro(err.message || 'Erro ao carregar a vitrine de filmes.');
      } finally {
        setCarregando(false);
      }
    };

    carregarDadosHome();
  }, []);

  const handleBuscarNaHome = (termo) => {
    navigate(`/catalogo?busca=${encodeURIComponent(termo)}`);
  };

  if (carregando) {
    return <p className="status-msg">Carregando plataforma...</p>;
  }

  if (erro) {
    return <p className="status-msg erro">{erro}</p>;
  }

  const destaque = vitrine[0] || null;
  const filmesFiltrados =
    categoriaAtiva === 'Todos'
      ? vitrine
      : vitrine.filter((filme) => filme.Genre && filme.Genre.includes(categoriaAtiva));

  return (
    <div>
      <Banner filme={destaque} />

      <div className="intro-banner">
        <p>
          Explore títulos icônicos, filtre por categoria e consulte avaliações e fichas técnicas do IMDb.
        </p>
        <Link to="/catalogo" className="btn-primary">
          Ver catálogo completo
        </Link>
      </div>

      <Pesquisa onBuscar={handleBuscarNaHome} />

      <Categorias
        categoriaAtiva={categoriaAtiva}
        onSelecionarCategoria={setCategoriaAtiva}
      />

      <section>
        <div className="section-header">
          <h2 className="section-title">🍿 Filmes em destaque</h2>
          <Link to="/catalogo" className="ver-todos-link">
            Explorar todos &rarr;
          </Link>
        </div>
        <ListaFilmes filmes={filmesFiltrados} />
      </section>
    </div>
  );
}

export default Home;