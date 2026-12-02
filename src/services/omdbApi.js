const API_KEY = '692489b9';
const BASE_URL = 'https://www.omdbapi.com/';

const TITULOS_VITRINE = [
  { pesquisa: 'Star Wars: Episode III - Revenge of the Sith', fallbackId: 'tt0121766' },
  { pesquisa: 'The Princess and the Frog', fallbackId: 'tt0780521' },
  { pesquisa: 'Fight Club', fallbackId: 'tt0137523' },
  { pesquisa: 'The Karate Kid', fallbackId: 'tt0087538' },
  { pesquisa: 'Black Panther', fallbackId: 'tt1825683' },
  { pesquisa: '10 Things I Hate About You', fallbackId: 'tt0147800' }
];

const TERMOS_CATALOGO_EXTRA = ['Batman', 'Avengers', 'Spider-Man', 'Matrix'];

export const buscarFilmesPorTitulo = async (titulo, page = 1) => {
  const response = await fetch(
    `${BASE_URL}?s=${encodeURIComponent(titulo)}&type=movie&page=${page}&apikey=${API_KEY}`
  );
  if (!response.ok) {
    throw new Error('Erro na comunicação com a API');
  }
  const data = await response.json();
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Nenhum filme encontrado');
  }
  return {
    filmes: data.Search,
    totalResultados: parseInt(data.totalResults, 10)
  };
};

export const buscarDetalhesPorId = async (imdbID) => {
  const response = await fetch(`${BASE_URL}?i=${imdbID}&plot=full&apikey=${API_KEY}`);
  if (!response.ok) {
    throw new Error('Erro ao buscar detalhes do filme');
  }
  const data = await response.json();
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Filme não encontrado');
  }
  return data;
};

export const buscarFilmePorTituloExato = async (titulo, fallbackId) => {
  const response = await fetch(
    `${BASE_URL}?t=${encodeURIComponent(titulo)}&type=movie&plot=full&apikey=${API_KEY}`
  );
  if (!response.ok) {
    throw new Error('Erro na comunicação com a API');
  }
  const data = await response.json();
  if (data.Response === 'True') {
    return data;
  }
  if (fallbackId) {
    return buscarDetalhesPorId(fallbackId);
  }
  throw new Error(data.Error || 'Filme não encontrado');
};

export const carregarVitrineFilmes = async () => {
  const promessas = TITULOS_VITRINE.map(({ pesquisa, fallbackId }) =>
    buscarFilmePorTituloExato(pesquisa, fallbackId).catch(() => null)
  );
  const filmes = await Promise.all(promessas);
  return filmes.filter((filme) => filme !== null);
};

export const carregarCatalogoInicial = async () => {
  const [vitrine, extrasRespostas] = await Promise.all([
    carregarVitrineFilmes(),
    Promise.all(
      TERMOS_CATALOGO_EXTRA.map((termo) =>
        fetch(`${BASE_URL}?s=${encodeURIComponent(termo)}&type=movie&apikey=${API_KEY}`)
          .then((res) => res.json())
          .catch(() => null)
      )
    )
  ]);

  const idsExistentes = new Set(vitrine.map((filme) => filme.imdbID));
  const candidatosExtras = [];

  extrasRespostas.forEach((res) => {
    if (res && res.Response === 'True' && Array.isArray(res.Search)) {
      res.Search.slice(0, 2).forEach((item) => {
        if (!idsExistentes.has(item.imdbID) && item.Poster !== 'N/A') {
          idsExistentes.add(item.imdbID);
          candidatosExtras.push(item.imdbID);
        }
      });
    }
  });

  const detalhesExtras = await Promise.all(
    candidatosExtras.slice(0, 6).map((id) => buscarDetalhesPorId(id).catch(() => null))
  );

  return [...vitrine, ...detalhesExtras.filter((filme) => filme !== null)];
};