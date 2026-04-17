const photos = [
  {
    id: 1,
    title: "Ranní hřeben",
    category: "Krajina",
    location: "Krkonoše",
    description: "Chladné světlo, ostrý vzduch a čistá horská linka. Ukázka hero krajiny.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    tags: ["hory", "světlo", "cestování"]
  },
  {
    id: 2,
    title: "Městská geometrie",
    category: "Architektura",
    location: "Praha",
    description: "Kontrast linií, stínů a rytmu ve veřejném prostoru.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
    tags: ["město", "linie", "beton"]
  },
  {
    id: 3,
    title: "Ticho lesa",
    category: "Příroda",
    location: "Šumava",
    description: "Minimalistický záběr na lesní hloubku a atmosféru po dešti.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    tags: ["les", "mlha", "klid"]
  },
  {
    id: 4,
    title: "Vlny a horizont",
    category: "Moře",
    location: "Atlantik",
    description: "Jednoduchá kompozice, která funguje na velké ploše i na mobilu.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    tags: ["moře", "modrá", "léto"]
  },
  {
    id: 5,
    title: "Pouliční moment",
    category: "Street",
    location: "Brno",
    description: "Dynamika města a každodenního pohybu v jednom snímku.",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80",
    tags: ["lidé", "město", "pohyb"]
  },
  {
    id: 6,
    title: "Samota v písku",
    category: "Cestování",
    location: "Maroko",
    description: "Ukázka barevně silné fotky, která oživí i strohý layout.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    tags: ["poušť", "cesta", "teplo"]
  },
  {
    id: 7,
    title: "Noční linky",
    category: "Architektura",
    location: "Vídeň",
    description: "Světlopis a struktura vhodná pro kontrastní zobrazení v dark mode.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    tags: ["noc", "světla", "město"]
  },
  {
    id: 8,
    title: "Jezero bez větru",
    category: "Krajina",
    location: "Alpy",
    description: "Klidná plocha a odraz jako ukázka jemnější vizuální estetiky.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    tags: ["jezero", "odraz", "ticho"]
  }
];

const STORAGE_KEYS = {
  theme: "gallery-theme",
  favorites: "gallery-favorites"
};

const state = {
  query: "",
  category: "Vše",
  favoritesOnly: false,
  lightboxIndex: 0,
  favorites: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]"))
};

const galleryGrid = document.getElementById("galleryGrid");
const filterBar = document.getElementById("filterBar");
const searchInput = document.getElementById("searchInput");
const favoritesOnly = document.getElementById("favoritesOnly");
const resultSummary = document.getElementById("resultSummary");
const emptyState = document.getElementById("emptyState");
const photoCount = document.getElementById("photoCount");
const categoryCount = document.getElementById("categoryCount");
const favoriteCount = document.getElementById("favoriteCount");
const themeToggle = document.getElementById("themeToggle");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");
const closeLightbox = document.getElementById("closeLightbox");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

function getCategories() {
  return ["Vše", ...new Set(photos.map((photo) => photo.category))];
}

function getFilteredPhotos() {
  return photos.filter((photo) => {
    const haystack = [photo.title, photo.location, photo.category, ...photo.tags].join(" ").toLowerCase();
    const matchesQuery = haystack.includes(state.query.toLowerCase().trim());
    const matchesCategory = state.category === "Vše" || photo.category === state.category;
    const matchesFavorite = !state.favoritesOnly || state.favorites.has(photo.id);

    return matchesQuery && matchesCategory && matchesFavorite;
  });
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...state.favorites]));
}

function updateStats() {
  photoCount.textContent = String(photos.length);
  categoryCount.textContent = String(getCategories().length - 1);
  favoriteCount.textContent = String(state.favorites.size);
}

function renderFilters() {
  const categories = getCategories();
  filterBar.innerHTML = categories
    .map(
      (category) => `
        <button
          class="filter-chip ${category === state.category ? "is-active" : ""}"
          type="button"
          data-category="${category}"
          aria-pressed="${String(category === state.category)}"
        >
          ${category}
        </button>
      `
    )
    .join("");

  filterBar.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      render();
    });
  });
}

function createCard(photo, index) {
  const isFavorite = state.favorites.has(photo.id);

  return `
    <article class="gallery-card">
      <img
        class="gallery-card__image"
        src="${photo.image}"
        alt="${photo.title} – ${photo.location}"
        loading="lazy"
      />
      <div class="gallery-card__content">
        <div class="gallery-card__top">
          <div>
            <h3 class="gallery-card__title">${photo.title}</h3>
            <p class="gallery-meta">${photo.category} · ${photo.location}</p>
          </div>
          <button class="icon-button ${isFavorite ? "is-active" : ""}" type="button" data-favorite="${photo.id}" aria-label="Přepnout oblíbené">
            ♥
          </button>
        </div>
        <p class="gallery-meta">${photo.description}</p>
        <ul class="gallery-card__tags">
          ${photo.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
        <div class="gallery-card__actions">
          <button class="card-link" type="button" data-open="${index}">Zobrazit detail</button>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(filteredPhotos) {
  galleryGrid.querySelectorAll("[data-favorite]").forEach((button) => {
    button.addEventListener("click", () => {
      const photoId = Number(button.dataset.favorite);
      if (state.favorites.has(photoId)) {
        state.favorites.delete(photoId);
      } else {
        state.favorites.add(photoId);
      }
      saveFavorites();
      updateStats();
      render();
    });
  });

  galleryGrid.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lightboxIndex = Number(button.dataset.open);
      openLightbox(filteredPhotos);
    });
  });
}

function renderGallery(filteredPhotos) {
  galleryGrid.innerHTML = filteredPhotos.map((photo, index) => createCard(photo, index)).join("");
  resultSummary.textContent = `Zobrazeno ${filteredPhotos.length} z ${photos.length} fotografií`;
  emptyState.classList.toggle("hidden", filteredPhotos.length > 0);
  bindCardEvents(filteredPhotos);
}

function openLightbox(filteredPhotos) {
  const photo = filteredPhotos[state.lightboxIndex];
  if (!photo) return;

  lightboxImage.src = photo.image;
  lightboxImage.alt = `${photo.title} – ${photo.location}`;
  lightboxCategory.textContent = photo.category;
  lightboxTitle.textContent = photo.title;
  lightboxDescription.textContent = `${photo.location} — ${photo.description}`;
  lightbox.showModal();
}

function changeLightboxPhoto(direction) {
  const filteredPhotos = getFilteredPhotos();
  if (!filteredPhotos.length) return;

  state.lightboxIndex = (state.lightboxIndex + direction + filteredPhotos.length) % filteredPhotos.length;
  openLightbox(filteredPhotos);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme) {
    applyTheme(savedTheme);
    return;
  }

  applyTheme("dark");
}

function render() {
  const filteredPhotos = getFilteredPhotos();
  renderFilters();
  renderGallery(filteredPhotos);
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

favoritesOnly.addEventListener("change", (event) => {
  state.favoritesOnly = event.target.checked;
  render();
});

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

closeLightbox.addEventListener("click", () => lightbox.close());
prevPhoto.addEventListener("click", () => changeLightboxPhoto(-1));
nextPhoto.addEventListener("click", () => changeLightboxPhoto(1));

lightbox.addEventListener("click", (event) => {
  const rect = lightbox.getBoundingClientRect();
  const isInDialog = rect.top <= event.clientY && event.clientY <= rect.top + rect.height
    && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;

  if (!isInDialog) {
    lightbox.close();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;

  if (event.key === "ArrowLeft") changeLightboxPhoto(-1);
  if (event.key === "ArrowRight") changeLightboxPhoto(1);
  if (event.key === "Escape") lightbox.close();
});

initTheme();
updateStats();
render();
