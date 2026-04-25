import { appData } from "./data.js";

const app = document.querySelector("#app");
const memberChip = document.querySelector("#member-chip");
const shellLogin = document.querySelector("#shell-login");
const shellCta = document.querySelector("#shell-cta");
const shellSearchInput = document.querySelector("#header-search-input");
const playerTitle = document.querySelector("#player-title");
const playerArtist = document.querySelector("#player-artist");
const playerCover = document.querySelector("#player-cover");
const playerCurrent = document.querySelector("#player-current");
const playerDuration = document.querySelector("#player-duration");
const playerSeek = document.querySelector("#player-seek");
const playerVolume = document.querySelector("#player-volume");
const playerLike = document.querySelector("#player-like");
const audio = document.querySelector("#audio-element");
const playerToggle = document.querySelector("#player-toggle");
const modal = document.querySelector("#premium-modal");
const toast = document.querySelector("#toast");

document.querySelector("#year").textContent = new Date().getFullYear();

const artistsById = new Map(appData.artists.map((artist) => [artist.id, artist]));
const albumsById = new Map(appData.albums.map((album) => [album.id, album]));
const tracksById = new Map(appData.tracks.map((track) => [track.id, track]));

const storageKey = "ngowamix-demo-state";
const defaultState = {
  user: {
    name: "Invité",
    email: "",
    plan: "visitor",
    tier: "free",
    joinedAt: "",
    renewalText: ""
  },
  currentTrackId: "",
  favorites: [],
  history: [],
  downloads: [],
  isPlaying: false,
  ui: {
    search: "",
    genre: "Tous",
    sort: "popularity"
  }
};

const state = loadState();
const homeHeroSlides = [
  {
    id: "hero-slide-1",
    image: "./assets/images/hero-slide-1.svg",
    eyebrow: "Scène live",
    title: "Ambiance maquis chic",
    copy: "Une scène chaude, élégante et très NGOWAMIX pour lancer l'écoute."
  },
  {
    id: "hero-slide-2",
    image: "./assets/images/hero-slide-2.svg",
    eyebrow: "Tradi-moderne",
    title: "Énergie ivoirienne",
    copy: "Des visuels premium qui portent la couleur musicale du site."
  },
  {
    id: "hero-slide-3",
    image: "./assets/images/hero-slide-3.svg",
    eyebrow: "Premium",
    title: "Expérience enrichie",
    copy: "Téléchargements réservés aux abonnés et navigation plus immersive."
  },
  {
    id: "hero-slide-4",
    image: "./assets/images/hero-slide-4.svg",
    eyebrow: "Nuit d'Abidjan",
    title: "Son, lumière, émotion",
    copy: "Une vitrine pensée pour les grands artistes et les beaux lancements."
  },
  {
    id: "hero-slide-5",
    image: "./assets/images/hero-slide-5.svg",
    eyebrow: "Culture",
    title: "100% identité ivoirienne",
    copy: "Un slider de 5 visuels pour donner plus de vie à la page d'accueil."
  }
];
let homeSliderIndex = 0;
let homeSliderTimer = null;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved) {
      return structuredClone(defaultState);
    }

    return {
      ...structuredClone(defaultState),
      ...saved,
      user: {
        ...defaultState.user,
        ...(saved.user || {})
      },
      ui: {
        ...defaultState.ui,
        ...(saved.ui || {})
      }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function money(value) {
  return new Intl.NumberFormat("fr-FR").format(value);
}

function initialsFrom(text) {
  return text
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function isPremium() {
  return state.user.tier === "premium";
}

function isSignedIn() {
  return state.user.plan !== "visitor";
}

function getArtist(id) {
  return artistsById.get(id);
}

function getAlbum(id) {
  return albumsById.get(id);
}

function getTrack(id) {
  return tracksById.get(id);
}

function routeParts() {
  return location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
}

function isHomeRoute() {
  return routeParts().length === 0;
}

function currentNavGroup() {
  const [root] = routeParts();

  if (!root) {
    return "home";
  }

  if (["explorer", "album", "track"].includes(root)) {
    return "music";
  }

  if (["artist", "artists"].includes(root)) {
    return "artists";
  }

  if (["playlist", "playlists"].includes(root)) {
    return "playlists";
  }

  return root;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function playerTrack() {
  return getTrack(state.currentTrackId);
}

function orderedTracks() {
  return [...appData.tracks].sort((a, b) => b.popularity - a.popularity);
}

function markHistory(trackId) {
  state.history = [trackId, ...state.history.filter((id) => id !== trackId)].slice(0, 8);
  saveState();
}

function updateShell() {
  const planMap = {
    visitor: "Visiteur",
    free: "Compte gratuit",
    monthly: "Premium mensuel",
    annual: "Premium annuel"
  };
  const navGroup = currentNavGroup();

  memberChip.textContent = planMap[state.user.plan] || "Compte";
  memberChip.className = `member-chip sr-only ${isPremium() ? "member-chip-premium" : ""}`;

  if (shellSearchInput) {
    shellSearchInput.value = navGroup === "music" ? state.ui.search : "";
  }

  if (navGroup === "home") {
    shellLogin.textContent = "Se connecter";
    shellLogin.href = "#/auth";
    shellCta.textContent = "S'inscrire";
    shellCta.href = "#/auth";
  } else if (isSignedIn()) {
    shellLogin.textContent = "Mon espace";
    shellLogin.href = "#/dashboard";
  } else {
    shellLogin.textContent = "Se connecter";
    shellLogin.href = "#/auth";
  }

  if (navGroup !== "home") {
    if (isPremium()) {
      shellCta.textContent = "Premium actif";
      shellCta.href = "#/dashboard";
    } else if (isSignedIn()) {
      shellCta.textContent = "Passer Premium";
      shellCta.href = "#/premium";
    } else {
      shellCta.textContent = "S'inscrire";
      shellCta.href = "#/auth";
    }
  }

  document.querySelectorAll("[data-nav]").forEach((link) => {
    const key = link.getAttribute("data-nav");
    const active = navGroup === key;
    link.classList.toggle("active", active);
  });
}

function syncPlayerUi() {
  const track = playerTrack();

  if (!track) {
    playerTitle.textContent = "Choisissez un morceau";
    playerArtist.textContent = "Écoute gratuite sur NGOWAMIX";
    playerCover.textContent = "NM";
    playerCover.style.background = "linear-gradient(135deg, #ff9f1c, #6b3400)";
    playerDuration.textContent = "0:00";
    playerCurrent.textContent = "0:00";
    playerSeek.value = "0";
    playerToggle.textContent = "▶";
    if (playerLike) {
      playerLike.textContent = "♡";
      playerLike.classList.remove("icon-button-active");
    }
    return;
  }

  const artist = getArtist(track.artistId);
  const album = getAlbum(track.albumId);

  playerTitle.textContent = track.title;
  playerArtist.textContent = `${artist.name} • ${album.title}`;
  playerCover.textContent = initialsFrom(track.title);
  playerCover.style.background = `linear-gradient(135deg, ${album.accent}, #261304)`;
  playerDuration.textContent = audio.duration ? formatTime(audio.duration) : "0:24";
  playerToggle.textContent = state.isPlaying ? "❚❚" : "▶";

  if (playerLike) {
    const liked = state.favorites.includes(track.id);
    playerLike.textContent = liked ? "♥" : "♡";
    playerLike.classList.toggle("icon-button-active", liked);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");

  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}

function openPremiumModal() {
  modal.classList.remove("hidden");
}

function closePremiumModal() {
  modal.classList.add("hidden");
}

function toggleFavorite(trackId) {
  if (state.favorites.includes(trackId)) {
    state.favorites = state.favorites.filter((id) => id !== trackId);
    showToast("Retiré de vos favoris");
  } else {
    state.favorites = [trackId, ...state.favorites].slice(0, 12);
    showToast("Ajouté à vos favoris");
  }

  saveState();
  render();
}

function triggerDownload(trackId) {
  const track = getTrack(trackId);

  if (!track) {
    return;
  }

  if (!isPremium()) {
    openPremiumModal();
    return;
  }

  if (!state.downloads.includes(trackId)) {
    state.downloads = [trackId, ...state.downloads];
  }

  saveState();

  const anchor = document.createElement("a");
  anchor.href = track.audioSrc;
  anchor.download = `${track.title.toLowerCase().replaceAll(" ", "-")}.wav`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();

  showToast(`${track.title} téléchargé`);
  render();
}

async function playTrack(trackId, autoplay = true) {
  const track = getTrack(trackId);

  if (!track) {
    return;
  }

  if (audio.src !== new URL(track.audioSrc, window.location.href).href) {
    audio.src = track.audioSrc;
    audio.currentTime = 0;
  }

  state.currentTrackId = trackId;
  markHistory(trackId);

  try {
    if (autoplay) {
      await audio.play();
      state.isPlaying = true;
    }
  } catch {
    state.isPlaying = false;
  }

  saveState();
  syncPlayerUi();
  renderMiniSelections();
}

function pauseTrack() {
  audio.pause();
  state.isPlaying = false;
  saveState();
  syncPlayerUi();
}

function togglePlayback() {
  if (!state.currentTrackId) {
    playTrack(orderedTracks()[0].id, true);
    return;
  }

  if (audio.paused) {
    audio.play();
    state.isPlaying = true;
  } else {
    audio.pause();
    state.isPlaying = false;
  }

  saveState();
  syncPlayerUi();
}

function playSiblingTrack(direction) {
  const queue = orderedTracks();
  const currentIndex = queue.findIndex((track) => track.id === state.currentTrackId);
  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + direction + queue.length) % queue.length;
  playTrack(queue[nextIndex].id, true);
}

function setHomeSliderIndex(index) {
  const total = homeHeroSlides.length;
  homeSliderIndex = (index + total) % total;
  syncHomeSlider();
}

function syncHomeSlider() {
  const track = document.querySelector("#home-slider-track");
  if (!track) {
    return;
  }

  track.style.transform = `translateX(-${homeSliderIndex * 100}%)`;

  document.querySelectorAll("[data-home-slide-dot]").forEach((dot) => {
    const isActive = Number(dot.dataset.homeSlideDot) === homeSliderIndex;
    dot.classList.toggle("hero-slider-dot-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

function stopHomeSlider() {
  if (homeSliderTimer) {
    window.clearInterval(homeSliderTimer);
    homeSliderTimer = null;
  }
}

function startHomeSlider() {
  stopHomeSlider();

  if (!isHomeRoute()) {
    return;
  }

  syncHomeSlider();
  homeSliderTimer = window.setInterval(() => {
    if (isHomeRoute() && document.visibilityState === "visible") {
      setHomeSliderIndex(homeSliderIndex + 1);
    }
  }, 4500);
}

const homeArtistShots = ["8% 78%", "15.4% 78%", "22.8% 78%", "30.2% 78%"];
const homeTrackShots = ["40.6% 69.4%", "40.6% 76.4%", "40.6% 83.6%"];

function offerChecklist() {
  return `
    <ul class="home-offer-list">
      <li>Téléchargements illimités</li>
      <li>Accès aux contenus exclusifs</li>
    </ul>
  `;
}

function offerCard(plan, options = {}) {
  const featured = options.featured || false;
  const heading = options.heading || (plan.id === "annual" ? "Annuel" : "Mensuel");
  const annualLabel = plan.id === "annual" ? `${money(plan.price * 12)} FCFA / an` : `${money(plan.price)} FCFA / mois`;
  const subtitle = plan.id === "annual" ? "Soit 5 000 FCFA / mois" : "Accès simple et immédiat";

  return `
    <article class="offer-card surface ${featured ? "offer-card-featured" : ""}">
      ${featured ? '<span class="offer-badge">Meilleure offre</span>' : ""}
      <span class="offer-label">${heading}</span>
      <h3>${annualLabel}</h3>
      <p>${subtitle}</p>
      ${offerChecklist()}
      <button class="button button-primary" type="button" data-select-plan="${plan.id}">
        ${featured ? "Choisir l'offre annuelle" : "Choisir l'offre mensuelle"}
      </button>
    </article>
  `;
}

function homeArtistCard(artist, index) {
  return `
    <a class="home-artist-card" href="#/artist/${artist.id}">
      <span class="home-artist-avatar" style="background-position:${homeArtistShots[index % homeArtistShots.length]}"></span>
      <strong>${artist.name}</strong>
      <span>Artiste</span>
    </a>
  `;
}

function homeTrackRow(track, index) {
  const artist = getArtist(track.artistId);
  const active = state.currentTrackId === track.id;

  return `
    <article class="home-track-row ${active ? "home-track-row-active" : ""}">
      <div class="home-track-thumb" style="background-position:${homeTrackShots[index % homeTrackShots.length]}"></div>
      <div class="home-track-copy">
        <strong>${track.title}</strong>
        <span>${artist.name}</span>
      </div>
      <div class="home-track-meta">
        <span>${track.duration}</span>
        <button class="play-orb" type="button" data-play-track="${track.id}" aria-label="Écouter ${track.title}">
          ▶
        </button>
        <button class="download-orb" type="button" data-download-track="${track.id}" aria-label="Télécharger ${track.title}">
          ${isPremium() ? "⇩" : "🔒"}
        </button>
      </div>
    </article>
  `;
}

function trackCard(track) {
  const artist = getArtist(track.artistId);
  const album = getAlbum(track.albumId);
  const favorite = state.favorites.includes(track.id);

  return `
    <article class="track-card surface">
      <div class="track-card-top">
        <div class="cover-tile" style="--cover-accent:${album.accent}">
          <span>${initialsFrom(track.title)}</span>
        </div>
        <div>
          <div class="tag-row">
            ${track.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            <span class="tag tag-premium">Téléchargement Premium</span>
          </div>
          <h3>${track.title}</h3>
          <p>${artist.name} • ${track.genre}</p>
          <span class="meta-line">${album.title} • ${track.duration}</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="button button-primary" type="button" data-play-track="${track.id}">
          Écouter
        </button>
        <button class="button button-ghost" type="button" data-download-track="${track.id}">
          Télécharger
        </button>
        <button class="icon-chip ${favorite ? "icon-chip-active" : ""}" type="button" data-favorite-track="${track.id}">
          ${favorite ? "♥" : "♡"}
        </button>
      </div>
      <div class="mini-links">
        <a href="#/track/${track.id}">Voir le morceau</a>
        <a href="#/artist/${artist.id}">Voir l'artiste</a>
      </div>
    </article>
  `;
}

function renderTrackResults(list) {
  return list.length
    ? list.map(trackCard).join("")
    : emptyState("Aucun morceau ne correspond à votre recherche.");
}

function artistCard(artist) {
  const artistAlbums = appData.albums.filter((album) => album.artistId === artist.id);
  const artistTracks = appData.tracks.filter((track) => track.artistId === artist.id);

  return `
    <article class="artist-card surface">
      <div class="artist-avatar" style="--artist-accent:${artist.accent}">
        <span>${initialsFrom(artist.name)}</span>
      </div>
      <div class="artist-meta">
        <span class="eyebrow">${artist.genre}</span>
        <h3>${artist.name}</h3>
        <p>${artist.tagline}</p>
        <div class="stat-row">
          <span>${artist.monthlyListeners}</span>
          <span>${artist.region}</span>
        </div>
      </div>
      <div class="card-actions">
        <a class="button button-primary" href="#/artist/${artist.id}">Découvrir</a>
        <button class="button button-ghost" type="button" data-play-track="${artistTracks[0].id}">
          Lancer
        </button>
      </div>
      <span class="meta-line">${artistAlbums.length} album${artistAlbums.length > 1 ? "s" : ""} en vedette</span>
    </article>
  `;
}

function albumCard(album) {
  const artist = getArtist(album.artistId);

  return `
    <article class="album-card surface">
      <div class="album-cover" style="--album-accent:${album.accent}">
        <span class="album-year">${album.year}</span>
        <strong>${album.title}</strong>
        <small>${artist.name}</small>
      </div>
      <div class="album-copy">
        <span class="eyebrow">${album.genre}</span>
        <h3>${album.title}</h3>
        <p>${album.description}</p>
        <div class="stat-row">
          <span>${album.mood}</span>
          <span>${album.trackIds.length} titres</span>
        </div>
      </div>
      <div class="card-actions">
        <a class="button button-primary" href="#/album/${album.id}">Voir l'album</a>
        <button class="button button-ghost" type="button" data-play-track="${album.trackIds[0]}">
          Écouter
        </button>
      </div>
    </article>
  `;
}

function playlistCard(playlist) {
  const leadTrack = getTrack(playlist.trackIds[0]);

  return `
    <article class="playlist-card surface" style="--playlist-accent:${playlist.accent}">
      <span class="eyebrow">Playlist</span>
      <h3>${playlist.title}</h3>
      <p>${playlist.description}</p>
      <div class="playlist-stack">
        ${playlist.trackIds
          .map((trackId) => {
            const track = getTrack(trackId);
            const artist = getArtist(track.artistId);
            return `<span>${track.title} • ${artist.name}</span>`;
          })
          .join("")}
      </div>
      <div class="card-actions">
        <button class="button button-primary" type="button" data-play-track="${leadTrack.id}">
          Lancer la playlist
        </button>
        <a class="button button-ghost" href="#/explorer">Explorer</a>
      </div>
    </article>
  `;
}

function sectionHeading(eyebrow, title, copy, action) {
  return `
    <div class="section-heading">
      <div>
        <span class="eyebrow">${eyebrow}</span>
        <h2>${title}</h2>
        <p>${copy}</p>
      </div>
      ${action || ""}
    </div>
  `;
}

function premiumBanner() {
  return `
    <section class="premium-banner surface">
      <div>
        <span class="eyebrow">Premium NGOWAMIX</span>
        <h2>Téléchargements illimités, même esprit, plus de liberté.</h2>
        <p>
          L'écoute reste gratuite pour tout le monde. Passez Premium pour garder
          vos morceaux, enrichir votre collection et soutenir la scène.
        </p>
      </div>
      <div class="premium-prices">
        <div class="price-chip">
          <strong>8 000 FCFA</strong>
          <span>par mois</span>
        </div>
        <div class="price-chip price-chip-highlight">
          <strong>5 000 FCFA / mois</strong>
          <span>engagement 12 mois</span>
        </div>
      </div>
    </section>
  `;
}

function renderHome() {
  const featuredArtists = appData.artists.slice(0, 4);
  const trendingTracks = orderedTracks().slice(0, 3);
  const monthlyPlan = appData.plans.find((plan) => plan.id === "monthly");
  const annualPlan = appData.plans.find((plan) => plan.id === "annual");

  return `
    <section class="reference-home">
      <section class="reference-hero surface">
        <div class="hero-brand-stack">
          <img src="./LOGO/LOGO.JPG" alt="Logo NGOWAMIX" class="hero-logo-large" />
          <p>Le son tradi-moderne ivoirien en un clic</p>
        </div>

        <div class="hero-copy-stack">
          <h2>
            Écoutez la musique
            <span>tradi-moderne</span>
            ivoirienne partout,
            à tout moment
          </h2>
          <p>
            L'écoute est gratuite sur <strong>NgowaMix</strong>.<br />
            Le téléchargement est réservé aux membres <strong>Premium</strong>.
          </p>
          <div class="hero-actions">
            <a class="button button-primary hero-cta" href="#/explorer">▶ Écouter gratuitement</a>
            <a class="button button-outline hero-cta" href="#/premium">♛ Passer Premium</a>
          </div>
        </div>

        <div class="hero-media-panel">
          <div class="hero-slider" aria-label="Slider visuel NGOWAMIX">
            <div id="home-slider-track" class="hero-slider-track">
              ${homeHeroSlides
                .map(
                  (slide) => `
                    <article class="hero-slide">
                      <img src="${slide.image}" alt="${slide.title}" />
                      <div class="hero-slide-copy">
                        <span>${slide.eyebrow}</span>
                        <strong>${slide.title}</strong>
                        <p>${slide.copy}</p>
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>

            <div class="hero-slider-controls">
              <button class="hero-slider-arrow" type="button" data-home-slide-action="prev" aria-label="Image précédente">
                ‹
              </button>
              <div class="hero-slider-dots">
                ${homeHeroSlides
                  .map(
                    (_, index) => `
                      <button
                        class="hero-slider-dot ${index === homeSliderIndex ? "hero-slider-dot-active" : ""}"
                        type="button"
                        data-home-slide-dot="${index}"
                        aria-label="Aller à l'image ${index + 1}"
                        aria-pressed="${index === homeSliderIndex ? "true" : "false"}"
                      ></button>
                    `
                  )
                  .join("")}
              </div>
              <button class="hero-slider-arrow" type="button" data-home-slide-action="next" aria-label="Image suivante">
                ›
              </button>
            </div>
          </div>

          <div class="hero-circle-badge">
            <strong>100%</strong>
            <span>TRADI-MODERNE</span>
            <span>IVOIRIEN</span>
            <div class="hero-flag">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </section>

      <section class="benefit-strip surface">
        <article class="benefit-item">
          <span class="benefit-icon">♪</span>
          <div>
            <strong>Streaming gratuit</strong>
            <span>Écoutez sans limite</span>
          </div>
        </article>
        <article class="benefit-item">
          <span class="benefit-icon">⇩</span>
          <div>
            <strong>Téléchargements illimités</strong>
            <span>Pour les membres Premium</span>
          </div>
        </article>
        <article class="benefit-item">
          <span class="benefit-icon">♛</span>
          <div>
            <strong>Contenus exclusifs</strong>
            <span>Rien que pour vous</span>
          </div>
        </article>
        <article class="benefit-item">
          <span class="benefit-icon">❤</span>
          <div>
            <strong>Soutien aux artistes</strong>
            <span>Encouragez le talent local</span>
          </div>
        </article>
      </section>

      <section class="reference-grid">
        <article class="artists-showcase surface">
          <div class="panel-head">
            <h3>Artistes populaires</h3>
            <a href="#/artists">Voir tout</a>
          </div>
          <div class="home-artist-grid">
            ${featuredArtists.map(homeArtistCard).join("")}
          </div>
        </article>

        <article class="new-sounds-panel surface">
          <div class="panel-head">
            <h3>Nouveaux sons</h3>
            <a href="#/explorer">Voir tout</a>
          </div>
          <div class="home-track-list">
            ${trendingTracks.map(homeTrackRow).join("")}
          </div>
        </article>

        <article class="premium-callout surface">
          <div class="premium-callout-copy">
            <span class="eyebrow">♛ Passez Premium</span>
            <h3>Téléchargez vos musiques préférées et profitez d'avantages exclusifs.</h3>
            <a class="button button-primary" href="#/premium">Découvrir les offres</a>
          </div>
        </article>
      </section>

      <section class="home-offers-grid">
        <article class="offers-intro">
          <h2>Nos offres Premium</h2>
          <p>Choisissez l'abonnement qui vous convient</p>
        </article>
        ${offerCard(monthlyPlan, { heading: "Mensuel" })}
        ${offerCard(annualPlan, { heading: "Annuel", featured: true })}
        <article class="payment-card surface">
          <span class="payment-label">Paiement 100% sécurisé</span>
          <div class="payment-logos">
            <span class="payment-logo payment-orange">Orange Money</span>
            <span class="payment-logo payment-mtn">MTN MoMo</span>
            <span class="payment-logo payment-moov">Moov Money</span>
            <span class="payment-logo payment-visa">VISA</span>
          </div>
          <p>Intégration facile et sécurisée</p>
        </article>
      </section>
    </section>
  `;
}

function filteredTracks() {
  const search = state.ui.search.trim().toLowerCase();
  const genre = state.ui.genre;
  const sort = state.ui.sort;

  let list = [...appData.tracks].filter((track) => {
    const artist = getArtist(track.artistId);
    const matchesSearch =
      !search ||
      track.title.toLowerCase().includes(search) ||
      artist.name.toLowerCase().includes(search) ||
      track.genre.toLowerCase().includes(search);
    const matchesGenre = genre === "Tous" || track.genre === genre;
    return matchesSearch && matchesGenre;
  });

  if (sort === "recent") {
    list.sort((a, b) => b.year - a.year || b.popularity - a.popularity);
  } else if (sort === "artist") {
    list.sort((a, b) => getArtist(a.artistId).name.localeCompare(getArtist(b.artistId).name));
  } else {
    list.sort((a, b) => b.popularity - a.popularity);
  }

  return list;
}

function renderExplorer() {
  const results = filteredTracks();

  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Catalogue</span>
        <h2>Explorer le son tradi-moderne ivoirien</h2>
        <p>
          Recherchez un morceau, filtrez par genre et lancez des écoutes gratuites en quelques secondes.
        </p>
      </div>
      <div class="filter-bar surface">
        <label>
          <span>Recherche</span>
          <input id="search-input" type="search" placeholder="Artiste, morceau, ambiance" value="${state.ui.search}" />
        </label>
        <label>
          <span>Genre</span>
          <select id="genre-filter">
            ${appData.genres
              .map((genre) => `<option value="${genre}" ${genre === state.ui.genre ? "selected" : ""}>${genre}</option>`)
              .join("")}
          </select>
        </label>
        <label>
          <span>Trier par</span>
          <select id="sort-filter">
            <option value="popularity" ${state.ui.sort === "popularity" ? "selected" : ""}>Popularité</option>
            <option value="recent" ${state.ui.sort === "recent" ? "selected" : ""}>Récent</option>
            <option value="artist" ${state.ui.sort === "artist" ? "selected" : ""}>Artiste</option>
          </select>
        </label>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div>
          <span class="eyebrow">Résultats</span>
          <h2 id="explorer-results-title">${results.length} morceaux à écouter</h2>
          <p>Streaming gratuit pour tous, téléchargement Premium uniquement.</p>
        </div>
      </div>
      <div id="explorer-results-grid" class="grid grid-tracks">
        ${renderTrackResults(results)}
      </div>
    </section>
  `;
}

function renderArtistsHub() {
  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Artistes</span>
        <h2>Les visages et les voix qui portent le son NGOWAMIX</h2>
        <p>Une sélection d'artistes, d'univers et de scènes prêtes à être explorées.</p>
      </div>
      <a class="button button-outline" href="#/premium">Découvrir Premium</a>
    </section>

    <section class="section-block">
      <div class="grid grid-artists">
        ${appData.artists.map(artistCard).join("")}
      </div>
    </section>
  `;
}

function renderPlaylistsHub() {
  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Playlists</span>
        <h2>Des ambiances prêtes à lancer selon votre moment</h2>
        <p>Maquis chic, route, soirée ou lever du jour: chaque playlist a sa couleur.</p>
      </div>
      <a class="button button-outline" href="#/explorer">Explorer le catalogue</a>
    </section>

    <section class="section-block">
      <div class="grid grid-playlists">
        ${appData.playlists.map(playlistCard).join("")}
      </div>
    </section>
  `;
}

function renderAboutPage() {
  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">À propos</span>
        <h2>NGOWAMIX valorise la musique tradi-moderne ivoirienne avec une présentation premium.</h2>
        <p>
          La plateforme met l'écoute gratuite au centre et réserve les téléchargements aux abonnés
          Premium, pour créer une expérience claire, élégante et durable.
        </p>
      </div>
      <a class="button button-primary" href="#/explorer">Commencer l'écoute</a>
    </section>

    <section class="info-grid">
      <article class="surface info-card">
        <h3>Mission</h3>
        <p>Donner de la visibilité à la scène ivoirienne dans un univers moderne et chaleureux.</p>
      </article>
      <article class="surface info-card">
        <h3>Expérience</h3>
        <p>Streaming gratuit, interface premium, playlists éditoriales et espace utilisateur prêt à évoluer.</p>
      </article>
      <article class="surface info-card">
        <h3>Modèle</h3>
        <p>8 000 FCFA par mois ou 5 000 FCFA par mois avec engagement annuel de 12 mois.</p>
      </article>
    </section>
  `;
}

function renderContactPage() {
  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Contact</span>
        <h2>Parlons diffusion, artistes, abonnements et partenariats.</h2>
        <p>Une page simple de présentation pour les futurs contacts de la plateforme.</p>
      </div>
      <a class="button button-primary" href="mailto:contact@ngowamix.local">Écrire à NGOWAMIX</a>
    </section>

    <section class="info-grid">
      <article class="surface info-card">
        <h3>Email</h3>
        <p>contact@ngowamix.local</p>
      </article>
      <article class="surface info-card">
        <h3>Partenariats</h3>
        <p>Label, management, média, sponsoring et opérations culturelles.</p>
      </article>
      <article class="surface info-card">
        <h3>Support</h3>
        <p>Assistance abonnement, compte Premium, téléchargements et espace membre.</p>
      </article>
    </section>
  `;
}

function renderArtistPage(artistId) {
  const artist = getArtist(artistId);

  if (!artist) {
    return renderNotFound();
  }

  const artistTracks = appData.tracks.filter((track) => track.artistId === artistId);
  const artistAlbums = appData.albums.filter((album) => album.artistId === artistId);

  return `
    <section class="detail-hero surface" style="--detail-accent:${artist.accent}">
      <div class="detail-visual artist-visual">
        <span>${initialsFrom(artist.name)}</span>
      </div>
      <div class="detail-copy">
        <span class="eyebrow">${artist.genre} • ${artist.region}</span>
        <h2>${artist.name}</h2>
        <p>${artist.bio}</p>
        <div class="stat-row">
          <span>${artist.monthlyListeners}</span>
          <span>${artistAlbums.length} albums en vedette</span>
        </div>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-play-track="${artistTracks[0].id}">
            Écouter l'artiste
          </button>
          <a class="button button-ghost" href="#/premium">Télécharger en Premium</a>
        </div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Titres populaires", "Les morceaux les plus joués", artist.tagline)}
      <div class="grid grid-tracks">
        ${artistTracks.map(trackCard).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Albums", "Les projets à découvrir", "Chaque album ouvre une ambiance différente.")}
      <div class="grid grid-albums">
        ${artistAlbums.map(albumCard).join("")}
      </div>
    </section>
  `;
}

function renderAlbumPage(albumId) {
  const album = getAlbum(albumId);

  if (!album) {
    return renderNotFound();
  }

  const artist = getArtist(album.artistId);
  const albumTracks = album.trackIds.map(getTrack);

  return `
    <section class="detail-hero surface" style="--detail-accent:${album.accent}">
      <div class="detail-visual album-visual">
        <strong>${album.title}</strong>
        <span>${album.year}</span>
      </div>
      <div class="detail-copy">
        <span class="eyebrow">${album.genre} • ${artist.name}</span>
        <h2>${album.title}</h2>
        <p>${album.description}</p>
        <div class="stat-row">
          <span>${album.mood}</span>
          <span>${album.trackIds.length} titres</span>
        </div>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-play-track="${albumTracks[0].id}">
            Lancer l'album
          </button>
          <button class="button button-ghost" type="button" data-download-track="${albumTracks[0].id}">
            Télécharger en Premium
          </button>
        </div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Tracklist", "Écoute gratuite, téléchargements Premium", "Cliquez sur un morceau pour ouvrir sa fiche détaillée.")}
      <div class="list-surface surface">
        ${albumTracks
          .map(
            (track) => `
              <div class="list-row ${state.currentTrackId === track.id ? "list-row-active" : ""}">
                <div>
                  <strong>${track.title}</strong>
                  <span>${track.duration} • ${track.genre}</span>
                </div>
                <div class="row-actions">
                  <a href="#/track/${track.id}">Détails</a>
                  <button type="button" data-play-track="${track.id}">Écouter</button>
                  <button type="button" data-download-track="${track.id}">Télécharger</button>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTrackPage(trackId) {
  const track = getTrack(trackId);

  if (!track) {
    return renderNotFound();
  }

  const artist = getArtist(track.artistId);
  const album = getAlbum(track.albumId);
  const related = appData.tracks.filter((item) => item.artistId === artist.id && item.id !== track.id).slice(0, 3);

  return `
    <section class="detail-hero surface" style="--detail-accent:${album.accent}">
      <div class="detail-visual track-visual">
        <span>${initialsFrom(track.title)}</span>
      </div>
      <div class="detail-copy">
        <span class="eyebrow">${track.genre} • ${track.year}</span>
        <h2>${track.title}</h2>
        <p>
          ${artist.name} signe ici un morceau à l'esprit ${album.mood.toLowerCase()}, porté par la couleur de l'album
          <a href="#/album/${album.id}">${album.title}</a>.
        </p>
        <div class="stat-row">
          <span>${track.duration}</span>
          <span>Popularité ${track.popularity}/100</span>
        </div>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-play-track="${track.id}">
            Écouter gratuitement
          </button>
          <button class="button button-ghost" type="button" data-download-track="${track.id}">
            Télécharger en Premium
          </button>
        </div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("À propos du morceau", "Une fiche pensée pour le futur produit", "La structure est prête pour brancher un vrai paiement et un vrai catalogue.")}
      <div class="info-grid">
        <article class="surface info-card">
          <h3>Accès</h3>
          <p>L'écoute est gratuite pour tous les visiteurs.</p>
          <p>Le téléchargement est réservé aux utilisateurs Premium.</p>
        </article>
        <article class="surface info-card">
          <h3>Album</h3>
          <p>${album.title}</p>
          <p>${artist.name}</p>
        </article>
        <article class="surface info-card">
          <h3>Badge</h3>
          <p>Ce contenu est téléchargeable avec le badge Premium.</p>
          <span class="tag tag-premium">Premium</span>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Autres morceaux", "Rester dans le même univers", "Une continuité de découverte autour de l'artiste.")}
      <div class="grid grid-tracks">
        ${related.map(trackCard).join("")}
      </div>
    </section>
  `;
}

function renderPremiumPage() {
  const monthlyPlan = appData.plans.find((plan) => plan.id === "monthly");
  const annualPlan = appData.plans.find((plan) => plan.id === "annual");

  return `
    <section class="page-hero surface premium-hero">
      <div>
        <span class="eyebrow">Abonnement Premium</span>
        <h2>Gardez la musique avec vous et soutenez la scène tradi-moderne.</h2>
        <p>
          Streaming gratuit pour tous. Premium pour télécharger, collectionner et profiter d'une expérience enrichie.
        </p>
      </div>
      <div class="premium-badges">
        <span>Téléchargements illimités</span>
        <span>Qualité audio supérieure</span>
        <span>Accès rapide à vos favoris</span>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Comparer", "Gratuit vs Premium", "Une lecture claire des droits d'écoute et de téléchargement.")}
      <div class="comparison surface">
        <div class="comparison-row comparison-head">
          <strong>Fonction</strong>
          <strong>Gratuit</strong>
          <strong>Premium</strong>
        </div>
        <div class="comparison-row">
          <span>Écoute en streaming</span>
          <span>Oui</span>
          <span>Oui</span>
        </div>
        <div class="comparison-row">
          <span>Téléchargement</span>
          <span>Non</span>
          <span>Illimité</span>
        </div>
        <div class="comparison-row">
          <span>Favoris et dashboard</span>
          <span>Oui</span>
          <span>Oui</span>
        </div>
        <div class="comparison-row">
          <span>Statut Premium visible</span>
          <span>Non</span>
          <span>Oui</span>
        </div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Tarifs", "Deux façons d'entrer dans l'expérience Premium", "Prix affichés en FCFA, clairement et sans surcharge.")}
      <div class="premium-offers-grid">
        ${offerCard(monthlyPlan, { heading: "Mensuel" })}
        ${offerCard(annualPlan, { heading: "Annuel", featured: true })}
      </div>
    </section>
  `;
}

function renderAuthPage() {
  return `
    <section class="section-block auth-layout">
      <article class="surface auth-card">
        <span class="eyebrow">Connexion / inscription</span>
        <h2>Créer votre espace NGOWAMIX</h2>
        <p>
          Cette démo simule trois états: visiteur, compte gratuit et compte Premium.
        </p>
        <form id="auth-form" class="auth-form">
          <label>
            <span>Nom</span>
            <input id="auth-name" name="name" type="text" placeholder="Votre nom" value="${state.user.name === "Invité" ? "" : state.user.name}" required />
          </label>
          <label>
            <span>Email</span>
            <input id="auth-email" name="email" type="email" placeholder="vous@exemple.com" value="${state.user.email}" required />
          </label>
          <label>
            <span>Choisissez un statut</span>
            <select id="auth-plan" name="plan">
              <option value="free" ${state.user.plan === "free" ? "selected" : ""}>Compte gratuit</option>
              <option value="monthly" ${state.user.plan === "monthly" ? "selected" : ""}>Premium mensuel</option>
              <option value="annual" ${state.user.plan === "annual" ? "selected" : ""}>Premium annuel</option>
            </select>
          </label>
          <button class="button button-primary" type="submit">Activer mon espace</button>
        </form>
      </article>

      <article class="surface auth-side">
        <span class="eyebrow">États simulés</span>
        <h3>Tester le parcours utilisateur</h3>
        <p>
          Passez d'un simple visiteur à un membre Premium et vérifiez instantanément l'accès aux téléchargements.
        </p>
        <div class="quick-actions">
          <button class="button button-ghost" type="button" data-quick-user="visitor">Mode visiteur</button>
          <button class="button button-ghost" type="button" data-quick-user="free">Compte gratuit</button>
          <button class="button button-primary" type="button" data-quick-user="annual">Premium annuel</button>
        </div>
      </article>
    </section>
  `;
}

function renderDashboardPage() {
  if (!isSignedIn()) {
    return `
      <section class="page-hero surface compact-hero">
        <div>
          <span class="eyebrow">Dashboard</span>
          <h2>Votre espace membre commence ici</h2>
          <p>Créez un compte gratuit ou Premium pour voir votre historique, vos favoris et vos téléchargements.</p>
        </div>
        <a class="button button-primary" href="#/auth">Créer mon compte</a>
      </section>
    `;
  }

  const favoriteTracks = state.favorites.map(getTrack).filter(Boolean);
  const historyTracks = state.history.map(getTrack).filter(Boolean);
  const downloadedTracks = state.downloads.map(getTrack).filter(Boolean);

  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Tableau de bord</span>
        <h2>Bienvenue, ${state.user.name}</h2>
        <p>
          ${isPremium() ? "Votre abonnement Premium est actif." : "Votre compte gratuit est prêt pour l'écoute."}
          ${state.user.renewalText || ""}
        </p>
      </div>
      <div class="dashboard-badges">
        <span>${isPremium() ? "Premium actif" : "Compte gratuit"}</span>
        <span>${state.user.email}</span>
      </div>
    </section>

    <section class="dashboard-grid">
      <article class="surface metric-card">
        <strong>${historyTracks.length}</strong>
        <span>Titres écoutés récemment</span>
      </article>
      <article class="surface metric-card">
        <strong>${favoriteTracks.length}</strong>
        <span>Favoris enregistrés</span>
      </article>
      <article class="surface metric-card">
        <strong>${isPremium() ? downloadedTracks.length : 0}</strong>
        <span>Téléchargements Premium</span>
      </article>
      <article class="surface metric-card">
        <strong>${isPremium() ? "Actif" : "Free"}</strong>
        <span>Statut d'abonnement</span>
      </article>
    </section>

    <section class="section-block">
      ${sectionHeading("Historique", "Vos dernières écoutes", "Le dashboard mémorise les extraits lancés dans la démo.")}
      <div class="grid grid-tracks">
        ${historyTracks.length ? historyTracks.map(trackCard).join("") : emptyState("Aucune écoute pour le moment.")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Favoris", "Vos morceaux enregistrés", "Ajoutez des titres à vos favoris depuis le catalogue.")}
      <div class="grid grid-tracks">
        ${favoriteTracks.length ? favoriteTracks.map(trackCard).join("") : emptyState("Ajoutez quelques morceaux à vos favoris.")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Playlists", "Ambiances suggérées", "Une base prête pour évoluer vers des playlists personnalisées.")}
      <div class="grid grid-playlists">
        ${appData.playlists.map(playlistCard).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHeading("Téléchargements", "Réservé aux membres Premium", "Vos téléchargements apparaissent ici dès qu'ils sont lancés.")}
      <div class="grid grid-tracks">
        ${
          isPremium()
            ? downloadedTracks.length
              ? downloadedTracks.map(trackCard).join("")
              : emptyState("Aucun téléchargement effectué pour l'instant.")
            : emptyState("Passez Premium pour débloquer les téléchargements.")
        }
      </div>
    </section>
  `;
}

function emptyState(message) {
  return `<article class="surface empty-card"><p>${message}</p></article>`;
}

function renderNotFound() {
  return `
    <section class="page-hero surface compact-hero">
      <div>
        <span class="eyebrow">Introuvable</span>
        <h2>Cette page n'existe pas encore</h2>
        <p>Revenez à l'accueil ou explorez le catalogue NGOWAMIX.</p>
      </div>
      <a class="button button-primary" href="#/">Retour à l'accueil</a>
    </section>
  `;
}

function currentView() {
  const [root, slug] = routeParts();

  if (!root) {
    return renderHome();
  }

  if (root === "explorer") {
    return renderExplorer();
  }

  if (root === "artists") {
    return renderArtistsHub();
  }

  if (root === "playlists") {
    return renderPlaylistsHub();
  }

  if (root === "artist") {
    return renderArtistPage(slug);
  }

  if (root === "album") {
    return renderAlbumPage(slug);
  }

  if (root === "track") {
    return renderTrackPage(slug);
  }

  if (root === "premium") {
    return renderPremiumPage();
  }

  if (root === "about") {
    return renderAboutPage();
  }

  if (root === "contact") {
    return renderContactPage();
  }

  if (root === "auth") {
    return renderAuthPage();
  }

  if (root === "dashboard") {
    return renderDashboardPage();
  }

  return renderNotFound();
}

function renderMiniSelections() {
  document.querySelectorAll("[data-play-track]").forEach((button) => {
    button.classList.toggle("playing", button.dataset.playTrack === state.currentTrackId && state.isPlaying);
  });
}

function refreshExplorerResults() {
  if (routeParts()[0] !== "explorer") {
    return;
  }

  const title = document.querySelector("#explorer-results-title");
  const grid = document.querySelector("#explorer-results-grid");
  const results = filteredTracks();

  if (title) {
    title.textContent = `${results.length} morceaux à écouter`;
  }

  if (grid) {
    grid.innerHTML = renderTrackResults(results);
    renderMiniSelections();
  }
}

function render() {
  stopHomeSlider();
  closePremiumModal();
  app.innerHTML = currentView();
  updateShell();
  renderMiniSelections();
  startHomeSlider();
}

function setUserFromPlan(plan) {
  if (plan === "visitor") {
    state.user = structuredClone(defaultState.user);
    showToast("Mode visiteur activé");
  } else {
    const premium = plan === "monthly" || plan === "annual";
    state.user = {
      name: state.user.name === "Invité" ? "Membre NGOWAMIX" : state.user.name,
      email: state.user.email || "membre@ngowamix.local",
      plan,
      tier: premium ? "premium" : "free",
      joinedAt: new Date().toLocaleDateString("fr-FR"),
      renewalText: premium
        ? `Renouvellement simulé: ${plan === "annual" ? "engagement 12 mois à 5 000 FCFA/mois" : "8 000 FCFA par mois"}.`
        : "Vous pouvez écouter gratuitement tout le catalogue démo."
    };
    showToast(premium ? "Statut Premium activé" : "Compte gratuit activé");
  }

  saveState();
  render();
}

function handleAuthSubmit(form) {
  const data = new FormData(form);
  const plan = data.get("plan");
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const premium = plan === "monthly" || plan === "annual";

  state.user = {
    name,
    email,
    plan,
    tier: premium ? "premium" : "free",
    joinedAt: new Date().toLocaleDateString("fr-FR"),
    renewalText: premium
      ? `Renouvellement simulé: ${plan === "annual" ? "5 000 FCFA/mois avec engagement 12 mois" : "8 000 FCFA par mois"}.`
      : "Compte gratuit actif."
  };

  saveState();
  showToast("Espace membre activé");
  location.hash = "#/dashboard";
}

document.addEventListener("click", (event) => {
  const playButton = event.target.closest("[data-play-track]");
  if (playButton) {
    playTrack(playButton.dataset.playTrack, true);
    return;
  }

  const downloadButton = event.target.closest("[data-download-track]");
  if (downloadButton) {
    triggerDownload(downloadButton.dataset.downloadTrack);
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite-track]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favoriteTrack);
    return;
  }

  const sliderAction = event.target.closest("[data-home-slide-action]");
  if (sliderAction) {
    const action = sliderAction.dataset.homeSlideAction;
    setHomeSliderIndex(action === "next" ? homeSliderIndex + 1 : homeSliderIndex - 1);
    startHomeSlider();
    return;
  }

  const sliderDot = event.target.closest("[data-home-slide-dot]");
  if (sliderDot) {
    setHomeSliderIndex(Number(sliderDot.dataset.homeSlideDot));
    startHomeSlider();
    return;
  }

  if (event.target.id === "player-like" && state.currentTrackId) {
    toggleFavorite(state.currentTrackId);
    return;
  }

  const planButton = event.target.closest("[data-select-plan]");
  if (planButton) {
    const chosenPlan = planButton.dataset.selectPlan;
    setUserFromPlan(chosenPlan);
    location.hash = "#/dashboard";
    return;
  }

  const quickUserButton = event.target.closest("[data-quick-user]");
  if (quickUserButton) {
    const quickPlan = quickUserButton.dataset.quickUser;
    if (quickPlan === "free") {
      state.user.name = "Compte gratuit";
      state.user.email = "free@ngowamix.local";
      setUserFromPlan("free");
    } else if (quickPlan === "annual") {
      state.user.name = "Membre Premium";
      state.user.email = "premium@ngowamix.local";
      setUserFromPlan("annual");
    } else {
      setUserFromPlan("visitor");
    }
    return;
  }

  if (event.target.id === "close-modal" || event.target === modal) {
    closePremiumModal();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;

  if (form.id === "auth-form") {
    event.preventDefault();
    handleAuthSubmit(form);
  }

  if (form.id === "header-search-form") {
    event.preventDefault();
    state.ui.search = String(shellSearchInput?.value || "").trim();
    saveState();

    if (location.hash !== "#/explorer") {
      location.hash = "#/explorer";
    } else {
      render();
    }
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "search-input") {
    state.ui.search = event.target.value;
    saveState();
    refreshExplorerResults();
  }

  if (event.target.id === "player-seek" && audio.duration) {
    const ratio = Number(event.target.value) / 100;
    audio.currentTime = ratio * audio.duration;
  }

  if (event.target.id === "player-volume") {
    audio.volume = Number(event.target.value) / 100;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "genre-filter") {
    state.ui.genre = event.target.value;
    saveState();
    refreshExplorerResults();
  }

  if (event.target.id === "sort-filter") {
    state.ui.sort = event.target.value;
    saveState();
    refreshExplorerResults();
  }
});

playerToggle.addEventListener("click", togglePlayback);
document.querySelector("#player-prev").addEventListener("click", () => playSiblingTrack(-1));
document.querySelector("#player-next").addEventListener("click", () => playSiblingTrack(1));

audio.addEventListener("play", () => {
  state.isPlaying = true;
  saveState();
  syncPlayerUi();
  renderMiniSelections();
});

audio.addEventListener("pause", () => {
  state.isPlaying = false;
  saveState();
  syncPlayerUi();
  renderMiniSelections();
});

audio.addEventListener("timeupdate", () => {
  const current = audio.currentTime || 0;
  const duration = audio.duration || 0;
  playerCurrent.textContent = formatTime(current);
  playerDuration.textContent = duration ? formatTime(duration) : "0:24";
  playerSeek.value = duration ? String((current / duration) * 100) : "0";
});

audio.addEventListener("loadedmetadata", syncPlayerUi);
audio.addEventListener("ended", () => playSiblingTrack(1));
window.addEventListener("hashchange", render);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePremiumModal();
  }
});

if (state.currentTrackId) {
  const track = getTrack(state.currentTrackId);
  if (track) {
    audio.src = track.audioSrc;
  }
}

audio.volume = Number(playerVolume?.value || 65) / 100;
syncPlayerUi();
render();
