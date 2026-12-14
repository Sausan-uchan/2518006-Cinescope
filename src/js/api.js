
const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NWQwNDZiZTZiNzliYWZiMmY0ODRlNjM1MGFlMzNmZSIsIm5iZiI6MTc5NjkxMjA3Mi45MzYsInN1YiI6IjZiMWFiM2M4ZWU1MzA1NzFiZDBmY2Y3MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.B4SrJsacJd44CqFXLLfwUkq_1bLQINrRl3E_CEroXp4";

const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

async function fetchAPI(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            accept: "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`Gagal mengambil data: ${response.status}`);
    }

    return await response.json();
}

// Mengambil film populer
export async function getPopularMovies() {
    return await fetchAPI("/movie/popular?language=id-ID&page=1");
}

// Mengambil film trending
export async function getTrendingMovies() {
    return await fetchAPI("/trending/movie/day?language=id-ID");
}

// Mencari film
export async function searchMovies(keyword) {
    return await fetchAPI(
        `/search/movie?query=${encodeURIComponent(keyword)}&language=id-ID`
    );
}

// Mengambil detail film
export async function getMovieDetail(id) {
    return await fetchAPI(`/movie/${id}?language=id-ID`);
}
