const apiKey = "7620032ccaf057637e38180854e496ec";

cargarNoticias();

document.getElementById("refresh").addEventListener("click", () => {
  cargarNoticias();
});

document.getElementById("searchButton").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  cargarNoticias(query);
});

document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = document.getElementById("searchInput").value.trim();
    cargarNoticias(query);
  }
});

function cargarNoticias(query = "mexico") {
  const urlOriginal = `https://gnews.io/api/v4/search?q=${query}&lang=es&max=12&apikey=${apiKey}`;

  const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(urlOriginal);

  fetch(proxyUrl)
    .then(response => response.json())
    .then(data => mostrarNoticias(data.articles))
    .catch(error => {
      console.error("Error al obtener las noticias:", error);
      document.getElementById("news-container").innerHTML =
        "<p class='error'>No se pudieron cargar las noticias.</p>";
    });
}

function mostrarNoticias(articulos) {
  const contenedor = document.getElementById("news-container");
  contenedor.innerHTML = ""; // Limpiar noticias anteriores

  if (!articulos || articulos.length === 0) {
    contenedor.innerHTML = "<p class='error'>No se encontraron resultados.</p>";
    return;
  }

  articulos.forEach(noticia => {
    const card = document.createElement("div");
    card.className = "news";

    card.innerHTML = `
      <img src="${noticia.image || 'https://via.placeholder.com/300'}" alt="Imagen de noticia">
      <h3>${noticia.title}</h3>
      <p>${noticia.description || "Sin descripción disponible."}</p>
      <a href="${noticia.url}" target="_blank">Leer más</a>
    `;

    contenedor.appendChild(card);
  });
}
