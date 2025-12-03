const crearTarjetaPelicula = (pelicula) => {
  
    const contenedorPelicula = document.createElement("div");
    contenedorPelicula.classList.add("contenedorRecomendacionesPeliculas");

    const imagen = document.createElement("img");
    imagen.src = `https://image.tmdb.org/t/p/w500/${pelicula.poster_path}`; 
    imagen.alt = pelicula.title || pelicula.name;

    const infoOverlay = document.createElement("div");
    infoOverlay.classList.add("info-overlay");

    const puntuacionAnoDiv = document.createElement("div");
    puntuacionAnoDiv.classList.add("puntuacion-ano");

    const puntuacionP = document.createElement("p");
    puntuacionP.innerHTML = `<i class="fas fa-star"></i> ${pelicula.vote_average.toFixed(1)}`;

    const anoP = document.createElement("p");
    const anio = pelicula.release_date ? pelicula.release_date.substring(0, 4) : 'N/A';
    anoP.textContent = anio;
    puntuacionAnoDiv.appendChild(puntuacionP);
    puntuacionAnoDiv.appendChild(anoP);

    const tituloP = document.createElement("p");
    tituloP.classList.add("titulo-pelicula");
    tituloP.textContent = pelicula.title || pelicula.name; 

    infoOverlay.appendChild(puntuacionAnoDiv);
    infoOverlay.appendChild(tituloP);
    
    contenedorPelicula.appendChild(imagen);
    contenedorPelicula.appendChild(infoOverlay);
    
    return contenedorPelicula;
}

const crearTarjetaPeliculasRecomendadas = (pelicula) => {
    const contenedorPeliculaRecomendada = document.createElement("div");
   
    contenedorPeliculaRecomendada.classList.add("peliculasRecomendadasItem"); 
    
    const imagen = document.createElement("img");
    imagen.src = `https://image.tmdb.org/t/p/w500/${pelicula.poster_path}`; 
    imagen.alt = pelicula.title || pelicula.name;

    const infoOverlay = document.createElement("div");
    infoOverlay.classList.add("info-overlay");

    const puntuacionAnoDiv = document.createElement("div");
    puntuacionAnoDiv.classList.add("puntuacion-ano");

    const puntuacionP = document.createElement("p");
    puntuacionP.innerHTML = `<i class="fas fa-star"></i> ${pelicula.vote_average.toFixed(1)}`;

    const anoP = document.createElement("p");
    const anio = pelicula.release_date ? pelicula.release_date.substring(0, 4) : 'N/A';
    anoP.textContent = anio;
    puntuacionAnoDiv.appendChild(puntuacionP);
    puntuacionAnoDiv.appendChild(anoP);

    const tituloP = document.createElement("p");
    tituloP.classList.add("titulo-pelicula");
    tituloP.textContent = pelicula.title || pelicula.name; 

    infoOverlay.appendChild(puntuacionAnoDiv);
    infoOverlay.appendChild(tituloP);
   
    contenedorPeliculaRecomendada.appendChild(imagen);
    contenedorPeliculaRecomendada.appendChild(infoOverlay);
    
    return contenedorPeliculaRecomendada;
}

const buscarPelicula = async () => {
   
    const peliculasGrid = document.getElementById('recomendacionesContenedor');
    const nombrePelicula = document.getElementById('buscar-pelicula').value.trim(); 

    if (nombrePelicula) {
       
        try {
            const API_KEY = '952018cdeb745ff0f0352f9d53c22ce0';
            const search_url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${(nombrePelicula)}&language=es-ES`;
            
            const response = await axios.get(search_url);
            const resultados = response.data.results; 
            peliculasGrid.innerHTML = '';
            
            if (resultados && resultados.length > 0) {
                resultados.slice(0, 8).forEach(pelicula => {
                    const peliculaCard = crearTarjetaPelicula(pelicula);
                    peliculasGrid.appendChild(peliculaCard);
                });
            } else {
                peliculasGrid.innerHTML = '<p class="no-encontrado">No se encontraron películas con ese título.</p>';
            }
        } catch (error) {
            console.error('Error fetch: ', error);
            peliculasGrid.innerHTML = '<p class="error-busqueda">Ocurrió un error al conectar con el servidor.</p>';
        }
    } 
};

document.addEventListener("DOMContentLoaded", () => {
   
    const seccionRecomendadasIndex = document.getElementById("peliculasRecomendadas"); 
    const seccionPeliculasGeneral = document.getElementById("recomendacionesContenedor"); 

    if (seccionRecomendadasIndex) {
        fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=952018cdeb745ff0f0352f9d53c22ce0")
        .then((response) => response.json()) 
        .then((data) => {
           
            const peliculasRecomendadasFiltradas = data.results.filter(pelicula => pelicula.vote_average > 6.0);
            
          
            peliculasRecomendadasFiltradas.slice(0, 16).forEach((pelicula) => {
                const peliculaCard = crearTarjetaPeliculasRecomendadas(pelicula); 
                seccionRecomendadasIndex.appendChild(peliculaCard); 
            });
        })
        .catch((error) => {
            console.error("Error de fetch en index.html:", error);
        });
    }

    if (seccionPeliculasGeneral) {
       
        fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=952018cdeb745ff0f0352f9d53c22ce0")
        .then((response) => response.json()) 
        .then((data) => {
             data.results.forEach((pelicula) => {
               
                const peliculaCard = crearTarjetaPelicula(pelicula); 
                seccionPeliculasGeneral.appendChild(peliculaCard); 
            });
        })
        .catch((error) => {
            console.error("Error de fetch en peliculas.html:", error);
        });
    }

    
    const botonBuscar = document.getElementById('boton-buscar');
    const inputBuscar = document.getElementById('buscar-pelicula');
    
    if (botonBuscar && inputBuscar) {
        botonBuscar.addEventListener('click', buscarPelicula);
        inputBuscar.addEventListener('keypress', function (e) {
            if(e.key === 'Enter'){
                console.log("search");
                buscarPelicula();
            }
        });
    }
});