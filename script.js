const newsContainer = document.getElementById('news-container');
const refreshButton = document.getElementById('refresh');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');

const titleSection = document.createElement('h2');
titleSection.classList.add('title-section');
titleSection.textContent = '🗞️ Noticias destacadas del día';
document.querySelector('main').prepend(titleSection);

const API_KEY = '7620032ccaf057637e38180854e496ec';

const BASE_URL = 'https://gnews.io/api/v4';

async function cargarNoticias(query = '') {
  newsContainer.innerHTML = '<p>Cargando noticias...</p>';

  if (query) {
    titleSection.textContent = `🔍 Mostrando resultados para: "${query}"`;
  } else {
    titleSection.textContent = '🗞️ Noticias destacadas del día';
  }

  const endpoint = query
  ? `${BASE_URL}/search?q=${encodeURIComponent(query)}&lang=es&max=9&token=${API_KEY}`
  : `${BASE_URL}/top-headlines?lang=es&max=9&token=${API_KEY}`;


  try {
    const respuesta = await fetch(endpoint);
    if (!respuesta.ok) throw new Error('Error al cargar las noticias');

    const datos = await respuesta.json();
    mostrarNoticias(datos.articles);
  } catch (error) {
    newsContainer.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

function mostrarNoticias(articulos) {
  newsContainer.innerHTML = '';

  if (!articulos || articulos.length === 0) {
    newsContainer.innerHTML = '<p>No hay noticias disponibles en este momento.</p>';
    return;
  }

  articulos.forEach(noticia => {
    const div = document.createElement('div');
    div.classList.add('news');

    div.innerHTML = `
      <img src="${noticia.image || 'https://via.placeholder.com/300x200'}" alt="Imagen de noticia">
      <h3>${noticia.title}</h3>
      <p>${noticia.description || 'Sin descripción disponible.'}</p>
      <a href="${noticia.url}" target="_blank">Leer más</a>
    `;
    newsContainer.appendChild(div);
  });
}

refreshButton.addEventListener('click', () => cargarNoticias());

searchButton.addEventListener('click', () => {
  const query = searchInput.value.trim();
  cargarNoticias(query);
});

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const query = searchInput.value.trim();
    cargarNoticias(query);
  }
});

cargarNoticias();
