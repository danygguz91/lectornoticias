const apiKey = "7620032ccaf057637e38180854e496ec";


// Cargar noticias al inicio
cargarNoticias();

// Evento botón actualizar
document.getElementById("refresh").addEventListener("click", () => {
  cargarNoticias();
});

// Evento búsqueda
document.getElementById("searchButton").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  cargarNoticias(query);
});

// Enter para buscar
document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = document.getElementById("searchInput").value.trim();
    cargarNoticias(query);
  }
});

// Usando CORSProxy.IO (FUNCIONA en GitHub Pages)
function cargarNoticias(query = "mexico") {
  const urlOriginal = `https://gnews.io/api/v4/search?q=${query}&lang=es&max=12&apikey=${apiKey}`;
  const proxy = "https://corsproxy.io/?";

  fetch(proxy + encodeURIComponent(urlOriginal))
    .then(res => res.json())
    .then(data => mostrarNoticias(data.articles))
    .catch(err => {
      console.error("Error:", err);
      document.getElementById("news-container").innerHTML =
        "<p class='error'>No se pudieron cargar las noticias.</p>";
    });
}

function mostrarNoticias(articulos) {
  const contenedor = document.getElementById("news-container");
  contenedor.innerHTML = "";

  if (!articulos || articulos.length === 0) {
    contenedor.innerHTML = "<p class='error'>No se encontraron noticias.</p>";
    return;
  }

  articulos.forEach(noticia => {
    const card = document.createElement("div");
    card.className = "news";

    card.innerHTML = `
      <img src="${noticia.image || 'https://via.placeholder.com/300'}" alt="Imagen noticia">
      <h3>${noticia.title}</h3>
      <p>${noticia.description || 'Sin descripción disponible.'}</p>
      <a href="${noticia.url}" target="_blank">Leer más</a>
    `;

    contenedor.appendChild(card);
  });
}

