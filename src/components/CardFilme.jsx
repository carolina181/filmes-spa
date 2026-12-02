import { Link } from 'react-router-dom';
import './CardFilme.css';

function CardFilme({ filme }) {
  const temPoster = filme.Poster && filme.Poster !== 'N/A';
  const temNota = filme.imdbRating && filme.imdbRating !== 'N/A';

  return (
    <Link to={`/filme/${filme.imdbID}`} className="card-filme">
      <div className="card-poster-wrapper">
        {temPoster ? (
          <img src={filme.Poster} alt={filme.Title} className="card-poster" loading="lazy" />
        ) : (
          <div className="card-placeholder">Sem Pôster</div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title" title={filme.Title}>
          {filme.Title}
        </h3>
        <div className="card-meta">
          <span>{filme.Year}</span>
          {temNota && <span className="card-rating">★ {filme.imdbRating}</span>}
        </div>
        <span className="card-link-detalhes">Ver detalhes &rarr;</span>
      </div>
    </Link>
  );
}

export default CardFilme;