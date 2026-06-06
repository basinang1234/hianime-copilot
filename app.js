// ============================================================
// HIANIME - Anime Streaming Website
// API: AniKotoAPI (https://anikotoapi.site/)
// ============================================================

const API_BASE = 'https://anikotoapi.site/api';

// State Management
const state = {
    currentAnime: null,
    currentEpisodes: [],
    currentEpisodeIndex: 0,
    watchlist: JSON.parse(localStorage.getItem('hianime_watchlist')) || [],
    trendingPage: 1,
    searchQuery: '',
    lastSection: 'homeSection'
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    state.lastSection = sectionId;
    window.scrollTo(0, 0);
}

// ============================================================
// API FUNCTIONS
// ============================================================

async function apiCall(endpoint) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`);
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
}

// ============================================================
// SEARCH FUNCTIONALITY
// ============================================================

document.getElementById('searchBtn')?.addEventListener('click', performSearch);
document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

async function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) {
        alert('Please enter a search query');
        return;
    }

    state.searchQuery = query;
    document.getElementById('searchQuery').textContent = query;
    showLoading();

    const data = await apiCall(`/search?query=${encodeURIComponent(query)}&page=1`);
    hideLoading();

    if (data && data.data && data.data.length > 0) {
        displaySearchResults(data.data);
    } else if (data && data.results && data.results.length > 0) {
        displaySearchResults(data.results);
    } else {
        document.getElementById('searchGrid').innerHTML = '';
        document.getElementById('noResults').style.display = 'flex';
        showSection('searchSection');
    }
}

function displaySearchResults(animes) {
    document.getElementById('noResults').style.display = 'none';
    const grid = document.getElementById('searchGrid');
    grid.innerHTML = '';

    animes.forEach(anime => {
        grid.innerHTML += createAnimeCard(anime);
    });

    showSection('searchSection');
    attachCardListeners();
}

// ============================================================
// HOME PAGE
// ============================================================

function goHome() {
    showSection('homeSection');
    if (document.getElementById('homeGrid').innerHTML === '') {
        loadHomeTrending();
    }
}

async function loadHomeTrending() {
    showLoading();
    const data = await apiCall('/trending');
    hideLoading();

    if (data && data.data) {
        displayTrendingHome(data.data.slice(0, 12));
    } else if (data && data.results) {
        displayTrendingHome(data.results.slice(0, 12));
    }
}

function displayTrendingHome(animes) {
    const grid = document.getElementById('homeGrid');
    grid.innerHTML = '';

    animes.forEach(anime => {
        grid.innerHTML += createAnimeCard(anime);
    });

    attachCardListeners();
}

// ============================================================
// TRENDING PAGE
// ============================================================

async function loadTrending() {
    state.trendingPage = 1;
    showLoading();

    const data = await apiCall(`/trending?page=${state.trendingPage}`);
    hideLoading();

    if (data && data.data) {
        displayTrending(data.data);
    } else if (data && data.results) {
        displayTrending(data.results);
    }
}

function displayTrending(animes) {
    const grid = document.getElementById('trendingGrid');
    grid.innerHTML = '';

    animes.forEach(anime => {
        grid.innerHTML += createAnimeCard(anime);
    });

    showSection('trendingSection');
    attachCardListeners();
    updatePaginationButtons();
}

// ============================================================
// RECENT PAGE
// ============================================================

async function loadRecent() {
    showLoading();

    const data = await apiCall('/recent');
    hideLoading();

    if (data && data.data) {
        displayRecent(data.data);
    } else if (data && data.results) {
        displayRecent(data.results);
    }
}

function displayRecent(animes) {
    const grid = document.getElementById('recentGrid');
    grid.innerHTML = '';

    animes.forEach(anime => {
        grid.innerHTML += createAnimeCard(anime);
    });

    showSection('recentSection');
    attachCardListeners();
}

// ============================================================
// ANIME CARD CREATION
// ============================================================

function createAnimeCard(anime) {
    const id = anime.id || anime._id || '';
    const title = anime.title?.en || anime.title || anime.name || 'Unknown';
    const poster = anime.poster || anime.image || anime.cover || '/placeholder.jpg';
    const rating = anime.rating || anime.score || 'N/A';
    const status = anime.status || 'Unknown';

    return `
        <div class="anime-card" data-id="${id}" onclick="viewAnimeDetails('${id}')">
            <img src="${poster}" alt="${title}" class="anime-poster" onerror="this.src='/placeholder.jpg'">
            <div class="anime-overlay">
                <div class="play-button">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="anime-info">
                <div class="anime-title">${title}</div>
                <div class="anime-meta">
                    <span class="anime-rating"><i class="fas fa-star"></i> ${rating}</span>
                    <span class="anime-status">${status}</span>
                </div>
            </div>
        </div>
    `;
}

function attachCardListeners() {
    document.querySelectorAll('.anime-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.anime-card')) {
                const id = card.dataset.id;
                viewAnimeDetails(id);
            }
        });
    });
}

// ============================================================
// ANIME DETAILS
// ============================================================

async function viewAnimeDetails(animeId) {
    showLoading();

    const data = await apiCall(`/anime/${animeId}`);
    hideLoading();

    if (data && data.data) {
        state.currentAnime = data.data;
        displayAnimeDetails(data.data);
    } else {
        alert('Failed to load anime details');
    }
}

function displayAnimeDetails(anime) {
    const id = anime.id || anime._id;
    document.getElementById('posterImg').src = anime.poster || anime.image || anime.cover || '/placeholder.jpg';
    document.getElementById('animeTitle').textContent = anime.title?.en || anime.title || 'Unknown';
    document.getElementById('animeStatus').textContent = anime.status || 'Unknown';
    document.getElementById('animeType').textContent = anime.type || 'Unknown';
    document.getElementById('animeEpisodes').textContent = anime.episodes?.count || anime.totalEpisodes || 'N/A';
    document.getElementById('animeYear').textContent = anime.year || 'N/A';
    document.getElementById('animeRating').textContent = anime.rating || anime.score || 'N/A';
    document.getElementById('animeDescription').textContent = anime.description || anime.synopsis || 'No description available';

    // Display genres
    const genresList = document.getElementById('genresList');
    genresList.innerHTML = '';
    if (anime.genres && anime.genres.length > 0) {
        anime.genres.forEach(genre => {
            genresList.innerHTML += `<span class="genre-tag">${genre}</span>`;
        });
    }

    // Update watchlist button
    updateWatchlistButton();

    showSection('detailsSection');
}

// ============================================================
// WATCHLIST FUNCTIONALITY
// ============================================================

function toggleWatchlist() {
    if (!state.currentAnime) return;

    const anime = state.currentAnime;
    const index = state.watchlist.findIndex(a => (a.id || a._id) === (anime.id || anime._id));

    if (index > -1) {
        state.watchlist.splice(index, 1);
    } else {
        state.watchlist.push(anime);
    }

    localStorage.setItem('hianime_watchlist', JSON.stringify(state.watchlist));
    updateWatchlistButton();
}

function updateWatchlistButton() {
    if (!state.currentAnime) return;

    const btn = document.getElementById('watchlistBtn');
    const isInWatchlist = state.watchlist.some(a => (a.id || a._id) === (state.currentAnime.id || state.currentAnime._id));

    if (isInWatchlist) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-bookmark"></i> Remove';
    } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-bookmark"></i> Add';
    }
}

function showWatchlist() {
    const grid = document.getElementById('watchlistGrid');
    const empty = document.getElementById('emptyWatchlist');

    if (state.watchlist.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'flex';
    } else {
        empty.style.display = 'none';
        grid.innerHTML = '';
        state.watchlist.forEach(anime => {
            grid.innerHTML += createAnimeCard(anime);
        });
        attachCardListeners();
    }

    showSection('watchlistSection');
}

// ============================================================
// EPISODES FUNCTIONALITY
// ============================================================

async function showEpisodes() {
    if (!state.currentAnime) return;

    const animeId = state.currentAnime.id || state.currentAnime._id;
    showLoading();

    const data = await apiCall(`/episodes/${animeId}`);
    hideLoading();

    if (data && data.data && data.data.episodes) {
        state.currentEpisodes = data.data.episodes;
    } else if (data && data.episodes) {
        state.currentEpisodes = data.episodes;
    } else if (data && Array.isArray(data)) {
        state.currentEpisodes = data;
    } else {
        alert('Failed to load episodes');
        return;
    }

    displayEpisodes();
}

function displayEpisodes() {
    const list = document.getElementById('episodesList');
    const title = document.getElementById('episodesTitle');

    title.textContent = `Episodes - ${state.currentAnime.title?.en || state.currentAnime.title || 'Unknown'}`;
    list.innerHTML = '';

    if (state.currentEpisodes.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No episodes available</p>';
        showSection('episodesSection');
        return;
    }

    state.currentEpisodes.forEach((episode, index) => {
        const episodeNum = episode.number || (index + 1);
        const type = episode.type || (episodeNum === state.currentEpisodes.length ? 'Final' : 'Regular');

        list.innerHTML += `
            <button class="episode-btn" onclick="playEpisode(${index})">
                <span class="episode-num">${episodeNum}</span>
                <span class="episode-type">${type}</span>
            </button>
        `;
    });

    showSection('episodesSection');
}

// ============================================================
// PLAYER FUNCTIONALITY
// ============================================================

async function playEpisode(episodeIndex) {
    state.currentEpisodeIndex = episodeIndex;
    const episode = state.currentEpisodes[episodeIndex];
    const animeId = state.currentAnime.id || state.currentAnime._id;
    const episodeId = episode.id || episode._id || episode.number || (episodeIndex + 1);

    showLoading();

    const data = await apiCall(`/episode/${animeId}/${episodeId}`);
    hideLoading();

    if (!data) {
        alert('Failed to load episode');
        return;
    }

    let videoSource = null;

    // Try to find video source from different API response formats
    if (data.data?.source) videoSource = data.data.source;
    else if (data.source) videoSource = data.source;
    else if (data.data?.url) videoSource = data.data.url;
    else if (data.url) videoSource = data.url;
    else if (data.sources && data.sources[0]) videoSource = data.sources[0].url;
    else if (data.streaming) videoSource = data.streaming;

    if (!videoSource) {
        alert('Video source not available');
        return;
    }

    displayPlayer(videoSource, episode, episodeIndex);
}

function displayPlayer(videoSource, episode, episodeIndex) {
    const episodeNum = episode.number || (episodeIndex + 1);
    const title = `${state.currentAnime.title?.en || state.currentAnime.title} - Episode ${episodeNum}`;
    const description = episode.title || episode.name || `Episode ${episodeNum}`;

    document.getElementById('videoSource').src = videoSource;
    document.getElementById('playerTitle').textContent = title;
    document.getElementById('playerDescription').textContent = description;
    document.getElementById('currentEpisode').textContent = episodeNum;
    document.getElementById('totalEpisodes').textContent = state.currentEpisodes.length;

    // Update button states
    document.getElementById('prevEpisodeBtn').disabled = episodeIndex === 0;
    document.getElementById('nextEpisodeBtn').disabled = episodeIndex === state.currentEpisodes.length - 1;

    // Reload video
    const video = document.getElementById('videoPlayer');
    video.load();

    showSection('playerSection');
}

function playPreviousEpisode() {
    if (state.currentEpisodeIndex > 0) {
        playEpisode(state.currentEpisodeIndex - 1);
    }
}

function playNextEpisode() {
    if (state.currentEpisodeIndex < state.currentEpisodes.length - 1) {
        playEpisode(state.currentEpisodeIndex + 1);
    }
}

// ============================================================
// PAGINATION
// ============================================================

document.getElementById('prevPage')?.addEventListener('click', () => {
    if (state.trendingPage > 1) {
        state.trendingPage--;
        loadTrending();
    }
});

document.getElementById('nextPage')?.addEventListener('click', () => {
    state.trendingPage++;
    loadTrending();
});

function updatePaginationButtons() {
    document.getElementById('pageInfo').textContent = `Page ${state.trendingPage}`;
    document.getElementById('prevPage').disabled = state.trendingPage === 1;
}

// ============================================================
// NAVIGATION
// ============================================================

function goBack() {
    if (state.currentEpisodes.length > 0) {
        displayEpisodes();
    } else if (state.currentAnime) {
        displayAnimeDetails(state.currentAnime);
    } else {
        showSection(state.lastSection);
    }
}

// ============================================================
// MOBILE MENU
// ============================================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================================
// INITIALIZATION
// ============================================================

window.addEventListener('load', () => {
    goHome();
});
