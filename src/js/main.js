
import {
    getPopularMovies,
    getTrendingMovies,
    searchMovies,
    getMovieDetail,
    IMAGE_URL
} from "./api.js";


const popularContainer = document.getElementById("popularMovies");
const trendingContainer = document.getElementById("trendingMovies");
const searchContainer = document.getElementById("searchMovies");

const searchSection = document.getElementById("searchSection");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const movieModal = document.getElementById("movieModal");
const movieDetail = document.getElementById("movieDetail");
const closeModal = document.getElementById("closeModal");


function displayMovies(movies, container) {
    container.innerHTML = "";

    if (!movies || movies.length === 0) {
        container.innerHTML =
            '<p class="status-message">Film tidak ditemukan.</p>';
        return;
    }

    movies.forEach(movie => {
        const poster = movie.poster_path
            ? `${IMAGE_URL}${movie.poster_path}`
            : "";

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img
                src="${poster || "https://placehold.co/300x450?text=No+Poster"}"
                alt="${movie.title}"
            >

            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>⭐ ${Number(movie.vote_average || 0).toFixed(1)} / 10</p>
            </div>
        `;

        card.addEventListener("click", () => {
            showMovieDetail(movie.id);
        });

        container.appendChild(card);
    });
}

// Memuat film populer
async function loadPopularMovies() {
    popularContainer.innerHTML =
        '<p class="status-message">Memuat film populer...</p>';

    try {
        const data = await getPopularMovies();
        displayMovies(data.results, popularContainer);
    } catch (error) {
        popularContainer.innerHTML =
            '<p class="status-message">Gagal memuat film populer. Periksa API Token dan koneksi internet.</p>';
        console.error(error);
    }
}

// Memuat film trending
async function loadTrendingMovies() {
    trendingContainer.innerHTML =
        '<p class="status-message">Memuat film trending...</p>';

    try {
        const data = await getTrendingMovies();
        displayMovies(data.results, trendingContainer);
    } catch (error) {
        trendingContainer.innerHTML =
            '<p class="status-message">Gagal memuat film trending.</p>';
        console.error(error);
    }
}

// Fitur pencarian film
searchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const keyword = searchInput.value.trim();

    if (!keyword) {
        alert("Masukkan judul film yang ingin dicari!");
        return;
    }

    searchSection.hidden = false;
    searchContainer.innerHTML =
        '<p class="status-message">Sedang mencari film...</p>';

    searchSection.scrollIntoView({ behavior: "smooth" });

    try {
        const data = await searchMovies(keyword);
        displayMovies(data.results, searchContainer);
    } catch (error) {
        searchContainer.innerHTML =
            '<p class="status-message">Pencarian gagal. Silakan coba lagi.</p>';
        console.error(error);
    }
});

// Menampilkan detail film
async function showMovieDetail(id) {
    movieModal.classList.add("active");

    movieDetail.innerHTML =
        '<p class="status-message">Memuat detail film...</p>';

    try {
        const movie = await getMovieDetail(id);

        const poster = movie.poster_path
            ? `${IMAGE_URL}${movie.poster_path}`
            : "https://placehold.co/300x450?text=No+Poster";

        const genres = movie.genres
            .map(genre => genre.name)
            .join(", ");

        movieDetail.innerHTML = `
            <div class="detail-container">
                <img src="${poster}" alt="${movie.title}">

                <div class="detail-text">
                    <h2>${movie.title}</h2>

                    <p class="detail-rating">
                        ⭐ Rating: ${Number(movie.vote_average || 0).toFixed(1)} / 10
                    </p>

                    <p>
                        <strong>Tanggal Rilis:</strong>
                        ${movie.release_date || "Tidak tersedia"}
                    </p>

                    <p>
                        <strong>Genre:</strong>
                        ${genres || "Tidak tersedia"}
                    </p>

                    <p>
                        <strong>Durasi:</strong>
                        ${movie.runtime ? movie.runtime + " menit" : "Tidak tersedia"}
                    </p>

                    <p>
                        <strong>Sinopsis:</strong><br>
                        ${movie.overview || "Sinopsis belum tersedia."}
                    </p>
                </div>
            </div>
        `;
    } catch (error) {
        movieDetail.innerHTML =
            '<p class="status-message">Gagal mengambil detail film.</p>';
        console.error(error);
    }
}

// Menutup detail film
closeModal.addEventListener("click", () => {
    movieModal.classList.remove("active");
});

movieModal.addEventListener("click", event => {
    if (event.target === movieModal) {
        movieModal.classList.remove("active");
    }
});

// Menjalankan halaman
loadPopularMovies();
loadTrendingMovies();