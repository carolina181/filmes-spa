import CardFilme from './CardFilme.jsx';
import './ListaFilmes.css';

function ListaFilmes({ filmes }) {
  if (!filmes || filmes.length === 0) {
    return <p className="status-msg">Nenhum filme encontrado para esta seleção.</p>;
  }

  return (
    <div className="lista-filmes">
      {filmes.map((filme) => (
        <CardFilme key={filme.imdbID} filme={filme} />
      ))}
    </div>
  );
}

export default ListaFilmes;