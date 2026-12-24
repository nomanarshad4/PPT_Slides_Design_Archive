"use strict";

const ARCHIVE_DECKS = [
  {
    id: "externalities-vermilion-cream-cyan",
    index: "01",
    shortTitle: "Externalities",
    title: "Externalities — Prices Do Not Capture All Costs",
    category: "Editorial",
    subtitle:
      "A 6-slide widescreen deck based on Thomas Helbling's IMF article, pairing simple economics graphs with Pakistan and global policy case studies.",
    tags: ["Economics", "Editorial Grid", "16:9 Widescreen", "Data Visuals"],
    pptxPath: "./externalities_vermilion+cream+cyan/Externalities_Presentation.pptx",
    pdfPath: "./externalities_vermilion+cream+cyan/helbling-externalities.pdf",
    readmePath: "./externalities_vermilion+cream+cyan/README.md",
    contactSheet: "./externalities_vermilion+cream+cyan/screenshots/full-deck.webp",
    palette: [
      {
        name: "Vermilion Red",
        hex: "#C82800",
        role: "Hero canvas & chart highlights",
      },
      {
        name: "Warm Cream",
        hex: "#F6EFE0",
        role: "Content surfaces & editorial cards",
      },
      {
        name: "Deep Crimson",
        hex: "#9B1D00",
        role: "Policy ledger canvas",
      },
      {
        name: "Deep Espresso",
        hex: "#180B06",
        role: "Dark showcase & closing canvas",
      },
      {
        name: "Electric Cyan",
        hex: "#1CE6F5",
        role: "Display accent, pills & primary callouts",
      },
    ],
    slides: [
      {
        number: "01",
        title: "Home — Externalities",
        canvas: "#C82800",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-01-home.webp",
        summary:
          "Two-tone display title (EXTERNALITIES), custom balance-scale and globe illustration, topic markers, and presenter attribution.",
      },
      {
        number: "02",
        title: "What Are Externalities",
        canvas: "#F6EFE0",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-02.webp",
        summary:
          "Negative vs. positive externalities comparison paired with a simplified Factory Cost vs. True Cost supply-demand graph.",
      },
      {
        number: "03",
        title: "Taxes vs Private Deals",
        canvas: "#9B1D00",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-03.webp",
        summary:
          "Pigou (1920), Coase (1960), the London congestion fee (-46%), and the three conditions for private bargaining.",
      },
      {
        number: "04",
        title: "Public Goods & Lahore Smog",
        canvas: "#180B06",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-04.webp",
        summary:
          "Shared goods, unowned nature, moral hazard, and Pakistan's Lahore Winter Smog case study (6.5% of GDP, 7.5 years).",
      },
      {
        number: "05",
        title: "Climate Change & Pakistan",
        canvas: "#F6EFE0",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-05.webp",
        summary:
          "Paris 2015 framework, Pakistan 2022 Floods (<1% global emissions vs. $30B+ damage), and international carbon tax chart.",
      },
      {
        number: "06",
        title: "Sources & Closing",
        canvas: "#180B06",
        image: "./externalities_vermilion+cream+cyan/screenshots/slide-06.webp",
        summary:
          "Reference directory citing IMF, World Bank, AQLI, TfL, and Sweden alongside the closing panel.",
      },
    ],
  },
  {
    id: "gender-bias-inclusivity",
    index: "02",
    shortTitle: "Gender Bias & Inclusivity in Language Use",
    title: "Gender Bias & Inclusivity in Language Use",
    category: "Editorial",
    subtitle:
      "A 17-slide widescreen deck on how everyday words shape fairness, identity, and belonging across 5 real-world case studies.",
    tags: ["5 Case Studies", "17 Slides", "16:9 Widescreen", "Analysis Charts"],
    pptxPath: "./Gender_Bias_Inclusivity/Gender_Bias.pptx",
    pdfPath: null,
    readmePath: "./Gender_Bias_Inclusivity/README.md",
    contactSheet: "./Gender_Bias_Inclusivity/Screenshots/full-deck.webp",
    palette: [
      {
        name: "Deep Espresso",
        hex: "#1E0A0E",
        role: "Dark hero & showcase canvas",
      },
      {
        name: "Dark Plum",
        hex: "#2D1319",
        role: "Dark card surface & metric containers",
      },
      {
        name: "Warm Cream",
        hex: "#F4EBDD",
        role: "Light content canvas & hero display text",
      },
      {
        name: "Soft Ivory",
        hex: "#FBF7F0",
        role: "Light card surface & chart frames",
      },
      {
        name: "Matcha Green",
        hex: "#74C32B",
        role: "Active pills, accent bars & highlights",
      },
    ],
    slides: [
      {
        number: "01",
        title: "Home — Gender Bias & Inclusivity",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-01-home.webp",
        summary:
          "Display title, editorial notebook and fountain pen hero image, presenter roll numbers, and submission note.",
      },
      {
        number: "02",
        title: "Case Study 1 — The Doctor Riddle",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-02.webp",
        summary:
          "Speaker 1 (Aeneas Arif): How a short riddle reveals hidden gender pictures in our heads.",
      },
      {
        number: "03",
        title: "Who Do People Picture First",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-03.webp",
        summary:
          "Bar chart showing default mental pictures linked to surgeon, engineer, teacher, and nurse.",
      },
      {
        number: "04",
        title: "Open Up the Mental Picture",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-04.webp",
        summary:
          "Three simple habits: drop extra gender tags, use singular they, and mix class examples.",
      },
      {
        number: "05",
        title: "Case Study 2 — Job Titles That Leave People Out",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-05.webp",
        summary:
          "Speaker 2 (Sarim Abubakar): Why old English job titles ending in man make people feel left out.",
      },
      {
        number: "06",
        title: "Old Words vs Modern Words",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-06.webp",
        summary:
          "Inclusion and clarity score bars alongside a 2x2 rule and example comparison grid.",
      },
      {
        number: "07",
        title: "Name the Job Not the Gender",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-07.webp",
        summary:
          "Easy everyday word swaps for occupations, group words, and greetings.",
      },
      {
        number: "08",
        title: "Case Study 3 — When AI Translates Gender Bias",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-08.webp",
        summary:
          "Speaker 3 (Awais Ali): How computer translators guess gender from old biased training text.",
      },
      {
        number: "09",
        title: "How Often AI Guessed by Gender",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-09.webp",
        summary:
          "Bar chart comparing old unedited AI models against audited balanced models.",
      },
      {
        number: "10",
        title: "Check AI Drafts Before Sharing",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-10.webp",
        summary:
          "Practical habits: check AI outputs, train on fair examples, and question online ads.",
      },
      {
        number: "11",
        title: "Case Study 4 — One-Sided Forms and Notices",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-11.webp",
        summary:
          "Speaker 4 (Raza Mahmood): How school handbooks and binary title boxes can feel unfair.",
      },
      {
        number: "12",
        title: "Common Myths vs Real Facts",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-12.webp",
        summary:
          "Neutral-form performance bars paired with three myth-busting fact cards.",
      },
      {
        number: "13",
        title: "Simple Fixes for Forms",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-13.webp",
        summary:
          "Before and after handbook updates using plural nouns, open titles, and clear notices.",
      },
      {
        number: "14",
        title: "Case Study 5 — The Salesperson Job Ad",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-14.webp",
        summary:
          "Speaker 5 (Daniyal Arif): How aggressive male-coded job ads push qualified people away.",
      },
      {
        number: "15",
        title: "How Wording Changes Who Applies",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-15.webp",
        summary:
          "Bar chart showing applicant interest for male-coded ads vs neutral-coded ads.",
      },
      {
        number: "16",
        title: "Rewrite Ads and Speak Fairly",
        canvas: "#1E0A0E",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-16.webp",
        summary:
          "Before and after job ad rewrite plus three daily speaking habits.",
      },
      {
        number: "17",
        title: "Thank You & Resources",
        canvas: "#F4EBDD",
        image: "./Gender_Bias_Inclusivity/Screenshots/slide-17.webp",
        summary:
          "Closing panel with Thank You, Any Questions, 5 Case Studies summary, and Academic Resources.",
      },
    ],
  },
];

const state = {
  searchQuery: "",
  activeCategory: "all",
  activeSlideByDeck: Object.fromEntries(ARCHIVE_DECKS.map((deck) => [deck.id, 0])),
  lightbox: {
    open: false,
    mode: "slides",
    deckId: null,
    slideIndex: 0,
  },
  toastTimer: null,
};

const elements = {
  deckList: document.getElementById("deckList"),
  emptyState: document.getElementById("emptyState"),
  paletteBoard: document.getElementById("paletteBoard"),
  filterChips: document.getElementById("filterChips"),
  deckSearch: document.getElementById("deckSearch"),
  openOverviewBtn: document.getElementById("openOverviewBtn"),
  statDecks: document.getElementById("statDecks"),
  statSlides: document.getElementById("statSlides"),
  statColors: document.getElementById("statColors"),
  lightbox: document.getElementById("lightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxCounter: document.getElementById("lightboxCounter"),
  lightboxCaption: document.getElementById("lightboxCaption"),
  lightboxAccent: document.getElementById("lightboxAccent"),
  lightboxPrevBtn: document.getElementById("lightboxPrevBtn"),
  lightboxNextBtn: document.getElementById("lightboxNextBtn"),
  closeLightboxBtn: document.getElementById("closeLightboxBtn"),
  toast: document.getElementById("toast"),
};

function padTwo(value) {
  return String(value).padStart(2, "0");
}

function showToast(message) {
  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  state.toastTimer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2200);
}

async function copyHex(hex, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(hex);
    } else {
      const tempInput = document.createElement("textarea");
      tempInput.value = hex;
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }
    showToast(`Copied ${hex} (${label})`);
  } catch {
    showToast(`${label}: ${hex}`);
  }
}

function renderStats() {
  if (!elements.statDecks || !elements.statSlides || !elements.statColors) return;
  const totalDecks = ARCHIVE_DECKS.length;
  const totalSlides = ARCHIVE_DECKS.reduce((sum, deck) => sum + deck.slides.length, 0);
  const totalColors = ARCHIVE_DECKS.reduce((sum, deck) => sum + deck.palette.length, 0);

  elements.statDecks.textContent = padTwo(totalDecks);
  elements.statSlides.textContent = padTwo(totalSlides);
  elements.statColors.textContent = padTwo(totalColors);
}

function renderCategoryChips() {
  if (!elements.filterChips) return;
  const categories = [...new Set(ARCHIVE_DECKS.map((deck) => deck.category))];
  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.filter = category;
    btn.textContent = category;
    elements.filterChips.appendChild(btn);
  });

  elements.filterChips.addEventListener("click", (event) => {
    const button = event.target.closest(".chip");
    if (!button) return;

    state.activeCategory = button.dataset.filter;
    elements.filterChips.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
    });
    renderDecks();
  });
}

function matchesFilter(deck) {
  const categoryMatch =
    state.activeCategory === "all" || deck.category === state.activeCategory;
  if (!categoryMatch) return false;

  const query = state.searchQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    deck.title,
    deck.subtitle,
    deck.category,
    ...deck.tags,
    ...deck.palette.flatMap((token) => [token.name, token.hex, token.role]),
    ...deck.slides.flatMap((slide) => [slide.title, slide.summary, slide.canvas]),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function createDeckCard(deck) {
  const activeIdx = state.activeSlideByDeck[deck.id] ?? 0;
  const activeSlide = deck.slides[activeIdx];

  const article = document.createElement("article");
  article.className = "deck-card";
  article.dataset.deckId = deck.id;

  article.innerHTML = `
    <div class="deck-header">
      <div>
        <span class="deck-index">DECK ${deck.index} · ${(deck.shortTitle || deck.title).toUpperCase()}</span>
        <p class="deck-subtitle">${deck.subtitle}</p>
      </div>
      <div class="deck-downloads">
        <a class="file-pill" href="${deck.pptxPath}" download>Download .PPTX</a>
        ${deck.pdfPath ? `<a class="file-pill" href="${deck.pdfPath}" target="_blank" rel="noopener noreferrer">Source .PDF</a>` : ""}
      </div>
    </div>

    <div class="deck-body">
      <div class="slide-stage-wrap">
        <div class="slide-frame" data-open-lightbox="${deck.id}">
          <img
            class="slide-main-img"
            src="${activeSlide.image}"
            alt="${deck.title} — ${activeSlide.title}"
            loading="eager"
          />
          <div class="stage-controls">
            <button
              type="button"
              class="stage-btn"
              data-step="-1"
              data-deck="${deck.id}"
              aria-label="Previous slide"
            >&#8592;</button>
            <button
              type="button"
              class="stage-btn"
              data-step="1"
              data-deck="${deck.id}"
              aria-label="Next slide"
            >&#8594;</button>
          </div>
          <span class="slide-counter-pill">${activeSlide.number} / ${padTwo(deck.slides.length)}</span>
        </div>

        <div class="thumb-rail">
          <button
            type="button"
            class="thumb-nav-btn"
            data-step="-1"
            data-deck="${deck.id}"
            aria-label="Previous slide"
          >&#8592;</button>
          <div class="thumb-strip" role="tablist" aria-label="Slide thumbnails">
            ${deck.slides
              .map(
                (slide, idx) => `
                <button
                  type="button"
                  class="thumb-btn ${idx === activeIdx ? "is-active" : ""}"
                  data-deck="${deck.id}"
                  data-slide-idx="${idx}"
                  aria-label="Jump to slide ${slide.number}: ${slide.title}"
                >
                  <img src="${slide.image}" alt="Slide ${slide.number} thumbnail" loading="lazy" />
                </button>
              `
              )
              .join("")}
          </div>
          <button
            type="button"
            class="thumb-nav-btn"
            data-step="1"
            data-deck="${deck.id}"
            aria-label="Next slide"
          >&#8594;</button>
        </div>
      </div>

      <aside class="deck-sidebar">
        <div class="active-slide-box">
          <span class="active-slide-tag">
            <span class="color-dot" style="background:${activeSlide.canvas}"></span>
            SLIDE ${activeSlide.number} · CANVAS ${activeSlide.canvas}
          </span>
          <h4 class="active-slide-title">${activeSlide.title}</h4>
        </div>

        <div>
          <p class="sidebar-label">Color System (Click to Copy)</p>
          <div class="swatch-row">
            ${deck.palette
              .map(
                (token) => `
                <button
                  type="button"
                  class="swatch-pill"
                  data-copy-hex="${token.hex}"
                  data-copy-label="${token.name}"
                  title="Copy ${token.name} (${token.hex})"
                >
                  <span class="swatch-chip" style="background:${token.hex}"></span>
                  <span>${token.hex}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div>
          <p class="sidebar-label">Attributes</p>
          <div class="tag-list">
            ${deck.tags.map((tag) => `<span class="meta-tag">${tag}</span>`).join("")}
          </div>
        </div>

        <div class="deck-footer-actions">
          <button
            type="button"
            class="btn btn-primary"
            data-open-lightbox="${deck.id}"
          >
            Inspect Fullscreen
          </button>
          <button
            type="button"
            class="btn btn-ghost"
            data-open-sheet="${deck.id}"
          >
            Contact Sheet
          </button>
        </div>
      </aside>
    </div>
  `;

  return article;
}

function renderDecks() {
  const prevScrollByDeck = {};
  elements.deckList.querySelectorAll(".deck-card").forEach((card) => {
    const strip = card.querySelector(".thumb-strip");
    if (strip) prevScrollByDeck[card.dataset.deckId] = strip.scrollLeft;
  });

  const visibleDecks = ARCHIVE_DECKS.filter(matchesFilter);
  elements.deckList.innerHTML = "";

  visibleDecks.forEach((deck) => {
    const card = createDeckCard(deck);
    elements.deckList.appendChild(card);
    const strip = card.querySelector(".thumb-strip");
    if (strip && prevScrollByDeck[deck.id] != null) {
      strip.scrollLeft = prevScrollByDeck[deck.id];
    }
  });

  elements.emptyState.hidden = visibleDecks.length > 0;
}

function renderPaletteBoard() {
  elements.paletteBoard.innerHTML = "";

  ARCHIVE_DECKS.forEach((deck) => {
    const group = document.createElement("div");
    group.className = "palette-group";

    const label = document.createElement("p");
    label.className = "palette-group-label";
    const shortTitle = deck.title.split(" — ")[0].toUpperCase();
    label.textContent = `${deck.index} ${shortTitle}`;
    group.appendChild(label);

    const row = document.createElement("div");
    row.className = "palette-row";

    deck.palette.forEach((token) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "palette-card";
      card.dataset.copyHex = token.hex;
      card.dataset.copyLabel = token.name;
      card.innerHTML = `
        <div class="palette-preview" style="background:${token.hex}"></div>
        <div class="palette-info">
          <p class="palette-name">${token.name}</p>
          <span class="palette-hex">${token.hex}</span>
          <p class="palette-role">${token.role}</p>
        </div>
      `;
      row.appendChild(card);
    });

    group.appendChild(row);
    elements.paletteBoard.appendChild(group);
  });
}

function setDeckSlide(deckId, nextIndex) {
  const deck = ARCHIVE_DECKS.find((item) => item.id === deckId);
  if (!deck) return;

  const total = deck.slides.length;
  state.activeSlideByDeck[deckId] = ((nextIndex % total) + total) % total;
  renderDecks();

  const card = elements.deckList.querySelector(`[data-deck-id="${deckId}"]`);
  const strip = card?.querySelector(".thumb-strip");
  const activeThumb = strip?.querySelector(".thumb-btn.is-active");
  if (strip && activeThumb) {
    const targetLeft =
      activeThumb.offsetLeft - strip.clientWidth / 2 + activeThumb.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }
}

function openSlideLightbox(deckId, slideIndex) {
  const deck = ARCHIVE_DECKS.find((item) => item.id === deckId);
  if (!deck) return;

  state.lightbox = {
    open: true,
    mode: "slides",
    deckId,
    slideIndex,
  };
  updateLightboxView();
  elements.lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function openContactSheetLightbox(deckId) {
  const deck = ARCHIVE_DECKS.find((item) => item.id === deckId) || ARCHIVE_DECKS[0];
  if (!deck) return;

  state.lightbox = {
    open: true,
    mode: "sheet",
    deckId: deck.id,
    slideIndex: 0,
  };
  updateLightboxView();
  elements.lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function updateLightboxView() {
  const deck = ARCHIVE_DECKS.find((item) => item.id === state.lightbox.deckId);
  if (!deck) return;

  if (state.lightbox.mode === "sheet") {
    elements.lightboxImage.src = deck.contactSheet;
    elements.lightboxImage.alt = `${deck.title} full presentation contact sheet`;
    elements.lightboxCounter.textContent = "FULL DECK";
    elements.lightboxTitle.textContent = deck.title;
    elements.lightboxCaption.textContent =
      `Complete ${deck.slides.length}-slide desktop overview showing full visual rhythm and palette progression.`;
    elements.lightboxAccent.textContent = `${deck.slides.length} SLIDES`;
    elements.lightboxPrevBtn.hidden = true;
    elements.lightboxNextBtn.hidden = true;
    return;
  }

  const slide = deck.slides[state.lightbox.slideIndex];
  elements.lightboxImage.src = slide.image;
  elements.lightboxImage.alt = `${deck.title} — ${slide.title}`;
  elements.lightboxCounter.textContent = `${slide.number} / ${padTwo(deck.slides.length)}`;
  elements.lightboxTitle.textContent = slide.title;
  elements.lightboxCaption.textContent = "";
  elements.lightboxAccent.textContent = `CANVAS ${slide.canvas}`;
  elements.lightboxPrevBtn.hidden = false;
  elements.lightboxNextBtn.hidden = false;
}

function stepLightbox(delta) {
  if (!state.lightbox.open || state.lightbox.mode !== "slides") return;
  const deck = ARCHIVE_DECKS.find((item) => item.id === state.lightbox.deckId);
  if (!deck) return;

  const total = deck.slides.length;
  state.lightbox.slideIndex = ((state.lightbox.slideIndex + delta) % total + total) % total;
  state.activeSlideByDeck[deck.id] = state.lightbox.slideIndex;
  updateLightboxView();
  renderDecks();
}

function closeLightbox() {
  state.lightbox.open = false;
  elements.lightbox.hidden = true;
  document.body.style.overflow = "";
}

function bindEvents() {
  if (elements.deckSearch) {
    elements.deckSearch.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      renderDecks();
    });
  }

  if (elements.openOverviewBtn) {
    elements.openOverviewBtn.addEventListener("click", () => {
      openContactSheetLightbox(ARCHIVE_DECKS[0].id);
    });
  }

  elements.deckList.addEventListener("click", (event) => {
    const stepBtn = event.target.closest("[data-step]");
    if (stepBtn) {
      event.stopPropagation();
      const deckId = stepBtn.dataset.deck;
      const delta = Number(stepBtn.dataset.step);
      setDeckSlide(deckId, (state.activeSlideByDeck[deckId] ?? 0) + delta);
      return;
    }

    const thumbBtn = event.target.closest("[data-slide-idx]");
    if (thumbBtn) {
      setDeckSlide(thumbBtn.dataset.deck, Number(thumbBtn.dataset.slideIdx));
      return;
    }

    const copyBtn = event.target.closest("[data-copy-hex]");
    if (copyBtn) {
      copyHex(copyBtn.dataset.copyHex, copyBtn.dataset.copyLabel);
      return;
    }

    const sheetBtn = event.target.closest("[data-open-sheet]");
    if (sheetBtn) {
      openContactSheetLightbox(sheetBtn.dataset.openSheet);
      return;
    }

    const lightboxTrigger = event.target.closest("[data-open-lightbox]");
    if (lightboxTrigger) {
      const deckId = lightboxTrigger.dataset.openLightbox;
      openSlideLightbox(deckId, state.activeSlideByDeck[deckId] ?? 0);
    }
  });

  elements.paletteBoard.addEventListener("click", (event) => {
    const card = event.target.closest("[data-copy-hex]");
    if (!card) return;
    copyHex(card.dataset.copyHex, card.dataset.copyLabel);
  });

  elements.lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
  elements.lightboxNextBtn.addEventListener("click", () => stepLightbox(1));
  elements.closeLightboxBtn.addEventListener("click", closeLightbox);

  elements.lightbox.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-lightbox")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!state.lightbox.open) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });
}

function init() {
  renderStats();
  renderCategoryChips();
  renderDecks();
  renderPaletteBoard();
  bindEvents();
}

init();
