import { Link } from 'react-router-dom';
import './Banner.css';

function Banner({ filme }) {
  if (!filme) return null;

  const temPoster = filme.Poster && filme.Poster !== 'N/A';

  return (
    <section
      className="banner"
      style={temPoster ? { backgroundImage: `url(${filme.Poster})` } : undefined}
    >
      <div className="banner-overlay" />
      <div className="banner-info">
        <span className="banner-tag">DESTAQUE DA SEMANA</span>
        <h1 className="banner-title">{filme.Title}</h1>
        <p className="banner-plot">{filme.Plot}</p>
        {filme.imdbRating && filme.imdbRating !== 'N/A' && (
          <div className="banner-rating">
            <span>★ {filme.imdbRating} / 10 IMDb</span>
          </div>
        )}
        <div className="banner-actions">
          <Link to={`/filme/${filme.imdbID}`} className="btn-primary">
            Ver detalhes &rarr;
          </Link>
          <Link to="/catalogo" className="btn-secondary">
            Explorar catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Banner;