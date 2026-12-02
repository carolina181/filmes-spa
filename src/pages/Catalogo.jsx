import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
//import { carregarCatalogoInicial, buscarFilmesPorTitulo } from '../services/omdbApi';
import Pesquisa from '../components/Pesquisa.jsx';
import Categorias from '../components/Categorias.jsx';
import ListaFilmes from '../components/ListaFilmes.jsx';
import './Catalogo.css';
import { carregarCatalogoInicial, buscarFilmesPorTitulo } from '../services/omdbApi.js';

function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const buscaInicialUrl = searchParams.get('busca') || '';

  const [filmesIniciais, setFilmesIniciais] = useState([]);
  const [filmesExibidos, setFilmesExibidos] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [termoBusca, setTermoBusca] = useState(buscaInicialUrl);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const iniciarCatalogo = async () => {
      try {
        setCarregando(true);
        setErro('');
        const lista = await carregarCatalogoInicial();
        setFilmesIniciais(lista);

        if (buscaInicialUrl) {
          const { filmes, totalResultados } = await buscarFilmesPorTitulo(buscaInicialUrl, 1);
          setFilmesExibidos(filmes);
          setPagina(1);
          setTotalPaginas(Math.ceil(totalResultados / 10));
        } else {
          setFilmesExibidos(lista);
        }
      } catch (err) {
        setErro(err.message || 'Erro ao carregar catálogo.');
      } finally {
        setCarregando(false);
      }
    };

    iniciarCatalogo();
  }, [buscaInicialUrl]);

  const executarBusca = async (termo, novaPagina = 1) => {
    try {
      setCarregando(true);
      setErro('');
      setTermoBusca(termo);
      setCategoriaAtiva('Todos');
      setSearchParams({ busca: termo });
      const { filmes, totalResultados } = await buscarFilmesPorTitulo(termo, novaPagina);
      setFilmesExibidos(filmes);
      setPagina(novaPagina);
      setTotalPaginas(Math.ceil(totalResultados / 10));
    } catch (err) {
      setFilmesExibidos([]);
      setErro(err.message || 'Nenhum filme encontrado.');
    } finally {
      setCarregando(false);
    }
  };

  const limparBusca = () => {
    setTermoBusca('');
    setCategoriaAtiva('Todos');
    setPagina(1);
    setTotalPaginas(1);
    setErro('');
    setSearchParams({});
    setFilmesExibidos(filmesIniciais);
  };

  const filtrarPorCategoria = (genero) => {
    setCategoriaAtiva(genero);
    if (termoBusca) {
      setTermoBusca('');
      setPagina(1);
      setTotalPaginas(1);
      setErro('');
      setSearchParams({});
    }

    if (genero === 'Todos') {
      setFilmesExibidos(filmesIniciais);
    } else {
      const filtrados = filmesIniciais.filter(
        (filme) => filme.Genre && filme.Genre.includes(genero)
      );
      setFilmesExibidos(filtrados);
    }
  };

  return (
    <div>
      <div className="catalogo-header">
        <h1>Catálogo de Filmes</h1>
        <p className="catalogo-subtitulo">
          Busque por qualquer título ou filtre nossa seleção por categoria.
        </p>
        <Pesquisa onBuscar={(t) => executarBusca(t, 1)} onLimpar={limparBusca} termoAtual={termoBusca} />
        {!termoBusca && (
          <Categorias categoriaAtiva={categoriaAtiva} onSelecionarCategoria={filtrarPorCategoria} />
        )}
      </div>

      {carregando ? (
        <p className="status-msg">Buscando filmes...</p>
      ) : erro ? (
        <p className="status-msg erro">{erro}</p>
      ) : (
        <>
          <ListaFilmes filmes={filmesExibidos} />

          {termoBusca && totalPaginas > 1 && (
            <div className="paginacao">
              <button
                type="button"
                className="paginacao-btn"
                disabled={pagina <= 1}
                onClick={() => executarBusca(termoBusca, pagina - 1)}
              >
                Anterior
              </button>
              <span>
                Página {pagina} de {totalPaginas}
              </span>
              <button
                type="button"
                className="paginacao-btn"
                disabled={pagina >= totalPaginas}
                onClick={() => executarBusca(termoBusca, pagina + 1)}
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Catalogo;