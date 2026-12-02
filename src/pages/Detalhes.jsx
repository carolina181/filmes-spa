import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
//import { buscarDetalhesPorId } from '../services/omdbApi.js';
import { buscarDetalhesPorId } from '../services/omdbApi.js';
import './Detalhes.css';

function Detalhes() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const carregarDetalhes = async () => {
      try {
        setCarregando(true);
        setErro('');
        const dados = await buscarDetalhesPorId(id);
        setFilme(dados);
      } catch (err) {
        setErro(err.message || 'Erro ao carregar detalhes do filme.');
      } finally {
        setCarregando(false);
      }
    };

    carregarDetalhes();
  }, [id]);

  if (carregando) {
    return <p className="status-msg">Carregando informações do filme...</p>;
  }

  if (erro || !filme) {
    return (
      <div>
        <Link to="/catalogo" className="btn-voltar">
          &larr; Voltar ao catálogo
        </Link>
        <p className="status-msg erro">{erro || 'Filme não encontrado.'}</p>
      </div>
    );
  }

  return (
    <div>
      <Link to="/catalogo" className="btn-voltar">
        &larr; Voltar ao catálogo
      </Link>

      <div className="detalhes-grid">
        <div>
          {filme.Poster && filme.Poster !== 'N/A' ? (
            <img src={filme.Poster} alt={filme.Title} className="detalhes-poster" />
          ) : (
            <div className="card-placeholder" style={{ height: '420px' }}>
              Sem Pôster
            </div>
          )}
        </div>

        <div>
          <h1 className="detalhes-titulo">{filme.Title}</h1>

          <div className="detalhes-tags">
            <span className="detalhes-badge">{filme.Year}</span>
            <span className="detalhes-badge">{filme.Rated}</span>
            <span className="detalhes-badge">{filme.Runtime}</span>
            <span className="detalhes-badge">{filme.Genre}</span>
          </div>

          {filme.imdbRating && filme.imdbRating !== 'N/A' && (
            <div className="detalhes-nota-box">
              <span className="nota-valor">★ {filme.imdbRating}/10</span>
              {filme.imdbVotes && filme.imdbVotes !== 'N/A' && (
                <span className="nota-votos">({filme.imdbVotes} avaliações)</span>
              )}
            </div>
          )}

          <p className="detalhes-sinopse">{filme.Plot}</p>

          <div className="detalhes-ficha">
            <div className="ficha-item">
              <strong>Diretor:</strong>
              <span>{filme.Director}</span>
            </div>
            <div className="ficha-item">
              <strong>Elenco Principal:</strong>
              <span>{filme.Actors}</span>
            </div>
            <div className="ficha-item">
              <strong>Roteiro:</strong>
              <span>{filme.Writer}</span>
            </div>
            <div className="ficha-item">
              <strong>Idioma:</strong>
              <span>{filme.Language}</span>
            </div>
            <div className="ficha-item">
              <strong>País:</strong>
              <span>{filme.Country}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detalhes;