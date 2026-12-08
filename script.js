const STORE_CONFIG = {
  storeName: "Mirano's Tech",
  whatsappNumber: "233535018301",
  flashsaleIncreaseGhs: 100
};

const DEVELOPER_CONFIG = {
  brandName: "MYSTIC TECH",
  phoneDisplay: "0556840932",
  phoneRaw: "233556840932",
  servicesSummary: "Websites, databases & POS for businesses, churches, schools & organizations"
};

const LAPTOP_CATALOG = [
  {
    id: "hp-probook-430-g8-video",
    brand: "hp",
    brandLabel: "HP",
    model: "HP ProBook 430 G8",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 13.3\" FHD",
    basePriceGhs: 4050,
    isFlashsale: true,
    negotiableNote: "",
    conditionNote: "Walk-through video preview available.",
    mediaType: "video",
    mediaSrc: "videos/hp-probook-430-g8.mp4"
  },
  {
    id: "dell-latitude-5320-video",
    brand: "dell",
    brandLabel: "Dell",
    model: "Dell Latitude 5320 2-in-1",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 13.3\" 2-in-1 Touch",
    basePriceGhs: 4200,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "2-in-1 convertible model with video preview.",
    mediaType: "video",
    mediaSrc: "videos/dell-latitude-5320.mp4"
  },
  {
    id: "hp-elitebook-840-g8-video",
    brand: "hp",
    brandLabel: "HP",
    model: "HP EliteBook 840 G8",
    specs: "Core i5 • 16GB RAM • 512GB SSD • 14\" FHD",
    basePriceGhs: null,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Business series laptop with video preview.",
    mediaType: "video",
    mediaSrc: "videos/hp-elitebook-840-g8.mp4"
  },
  {
    id: "hp-probook-440-g4-video",
    brand: "hp",
    brandLabel: "HP",
    model: "HP ProBook 440 G4/G5",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 14\" Display",
    basePriceGhs: null,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "14-inch business laptop with video preview.",
    mediaType: "video",
    mediaSrc: "videos/hp-probook-440-g4.mp4"
  },
  {
    id: "hp-elitebook-830-g6-a",
    brand: "hp",
    brandLabel: "HP",
    model: "HP EliteBook 830 G6/G5",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 13.3\" Display",
    basePriceGhs: 4200,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Compact aluminum chassis for daily productivity.",
    mediaType: "image",
    mediaSrc: "images/hp-elitebook-830-g6.jpeg"
  },
  {
    id: "hp-elitebook-1030-g4",
    brand: "hp",
    brandLabel: "HP",
    model: "HP EliteBook 1030 G4/G3",
    specs: "Core i7 • 16GB RAM • 512GB SSD • 13.3\" Touch",
    basePriceGhs: 4450,
    isFlashsale: false,
    negotiableNote: "Slightly negotiable",
    conditionNote: "Slim executive build.",
    mediaType: "image",
    mediaSrc: "images/hp-elitebook-1030-g4.jpeg"
  },
  {
    id: "lenovo-thinkpad-x13-yoga",
    brand: "lenovo",
    brandLabel: "Lenovo",
    model: "Lenovo ThinkPad X13 Yoga",
    specs: "Core i5 • 16GB RAM • 256GB SSD • 13.3\" Touch",
    basePriceGhs: 4450,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Versatile Yoga convertible ThinkPad.",
    mediaType: "image",
    mediaSrc: "images/lenovo-thinkpad-x13-yoga.jpeg"
  },
  {
    id: "lenovo-thinkpad-x1-yoga",
    brand: "lenovo",
    brandLabel: "Lenovo",
    model: "Lenovo ThinkPad X1 Yoga",
    specs: "Core i7 • 8GB RAM • 256GB SSD • 14\" Touch",
    basePriceGhs: 3400,
    isFlashsale: false,
    negotiableNote: "Slightly negotiable",
    conditionNote: "Flagship ThinkPad X1 Yoga series.",
    mediaType: "image",
    mediaSrc: "images/lenovo-thinkpad-x1-yoga.jpeg"
  },
  {
    id: "dell-latitude-7390",
    brand: "dell",
    brandLabel: "Dell",
    model: "Dell Latitude 7390",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 13.3\" Display",
    basePriceGhs: 2650,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Portable Latitude laptop for work and study.",
    mediaType: "image",
    mediaSrc: "images/dell-latitude-7390.jpeg"
  },
  {
    id: "hp-elitebook-830-g6-b",
    brand: "hp",
    brandLabel: "HP",
    model: "HP EliteBook 830 G6/G5",
    specs: "Core i5 • 8GB RAM • 256GB SSD • 13.3\" Display",
    basePriceGhs: 3950,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Additional unit in stock.",
    mediaType: "image",
    mediaSrc: "images/hp-elitebook-830-g6.jpeg"
  },
  {
    id: "dell-xps-16-9640",
    brand: "dell",
    brandLabel: "Dell",
    model: "Dell XPS 16 9640",
    specs: "Intel Core Ultra • 16GB+ RAM • NVMe SSD • 16.3\" Display",
    basePriceGhs: null,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Premium Dell XPS lineup.",
    mediaType: "image",
    mediaSrc: "images/dell-xps.jpeg"
  },
  {
    id: "hp-elitebook-745-g6",
    brand: "hp",
    brandLabel: "HP",
    model: "HP EliteBook 745 G6",
    specs: "Ryzen 5 • 8GB RAM • 256GB SSD • 14\" Display",
    basePriceGhs: 3400,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "14-inch EliteBook ready for daily tasks.",
    mediaType: "image",
    mediaSrc: "images/hp-elitebook-745-g6.jpeg"
  },
  {
    id: "samsung-galaxy-a07-128gb",
    brand: "samsung",
    brandLabel: "Samsung",
    model: "Samsung Galaxy A07",
    specs: "Brand New • 128GB Storage • 6.7\" 90Hz • 50MP Camera • 5000mAh",
    basePriceGhs: 1599,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Brand new 128GB unit.",
    mediaType: "image",
    mediaSrc: "images/a07.jpeg"
  },
  {
    id: "samsung-galaxy-a16-128gb",
    brand: "samsung",
    brandLabel: "Samsung",
    model: "Samsung Galaxy A16",
    specs: "Brand New • 128GB Storage • 6.7\" Super AMOLED 90Hz • 50MP • 5000mAh",
    basePriceGhs: 1870,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Brand new 128GB unit.",
    mediaType: "image",
    mediaSrc: "images/a16.jpeg"
  },
  {
    id: "samsung-galaxy-a17-128gb",
    brand: "samsung",
    brandLabel: "Samsung",
    model: "Samsung Galaxy A17",
    specs: "Brand New • 128GB Storage • 6.7\" Super AMOLED 90Hz • 50MP OIS • 5000mAh",
    basePriceGhs: 1950,
    isFlashsale: false,
    negotiableNote: "",
    conditionNote: "Brand new 128GB unit.",
    mediaType: "image",
    mediaSrc: "images/a17.jpeg"
  }
];

function buildStoreWhatsAppUrl(message) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildDeveloperWhatsAppUrl(message) {
  return `https://wa.me/${DEVELOPER_CONFIG.phoneRaw}?text=${encodeURIComponent(message)}`;
}

function getEffectivePriceGhs(item) {
  if (typeof item.basePriceGhs !== "number") {
    return null;
  }
  return item.isFlashsale
    ? item.basePriceGhs + STORE_CONFIG.flashsaleIncreaseGhs
    : item.basePriceGhs;
}

function formatGhs(amount) {
  return `GHS ${amount.toLocaleString("en-US")}`;
}

function renderCatalog(items) {
  const grid = document.getElementById("catalog-grid");
  const countLabel = document.getElementById("catalog-count");

  if (!grid || !countLabel) return;

  countLabel.textContent =
    items.length === 1 ? "Showing 1 laptop" : `Showing ${items.length} laptops`;

  if (items.length === 0) {
    grid.innerHTML =
      '<div class="empty-state">No laptops match your current filter or search. Try clearing the search or switching brands.</div>';
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const effectivePrice = getEffectivePriceGhs(item);
      const hasPrice = effectivePrice !== null;

      const mediaMarkup =
        item.mediaType === "video"
          ? `<video controls preload="metadata" playsinline aria-label="${item.model} video preview">
               <source src="${item.mediaSrc}" type="video/mp4" />
               Your browser does not support video playback.
             </video>
             <span class="media-badge">Video</span>`
          : `<img src="${item.mediaSrc}" alt="${item.model}" loading="lazy" />
             <span class="media-badge">Photo</span>`;

      const specsMarkup = item.specs
        ? `<div class="product-specs-box">
             <span class="specs-label">Specs</span>
             <p class="product-specs">${item.specs}</p>
           </div>`
        : "";

      const priceHtml = hasPrice
        ? `<span class="price-value">${formatGhs(effectivePrice)}</span>`
        : `<span class="price-value is-contact">Contact for Price</span>`;

      const noteSubtext = item.negotiableNote
        ? `<span class="price-tag">${item.negotiableNote}</span>`
        : "";

      const specSummary = item.specs ? ` [${item.specs}]` : "";
      const waMessage = hasPrice
        ? `Hello ${STORE_CONFIG.storeName}, I am interested in the ${item.model}${specSummary} listed at ${formatGhs(effectivePrice)}. Is it still available?`
        : `Hello ${STORE_CONFIG.storeName}, I would like to know the price and availability for the ${item.model}${specSummary}.`;

      const ctaLabel = hasPrice ? "Inquire on WhatsApp" : "Contact for Price";

      return `
        <article class="product-card">
          <div class="product-media">
            ${mediaMarkup}
          </div>
          <div class="product-body">
            <span class="product-brand">${item.brandLabel}</span>
            <h3 class="product-title">${item.model}</h3>
            <p class="product-note">${item.conditionNote}</p>
            <div class="product-footer">
              ${specsMarkup}
              <div class="price-row">
                ${priceHtml}
                ${noteSubtext}
              </div>
              <a
                href="${buildStoreWhatsAppUrl(waMessage)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-whatsapp"
              >
                ${ctaLabel}
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function initFiltersAndSearch() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("search-input");
  let activeBrand = "all";
  let searchQuery = "";

  function applyFilters() {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = LAPTOP_CATALOG.filter((item) => {
      const matchesBrand = activeBrand === "all" || item.brand === activeBrand;
      const matchesQuery =
        !normalizedQuery ||
        item.model.toLowerCase().includes(normalizedQuery) ||
        item.brandLabel.toLowerCase().includes(normalizedQuery) ||
        (item.specs && item.specs.toLowerCase().includes(normalizedQuery)) ||
        item.conditionNote.toLowerCase().includes(normalizedQuery);
      return matchesBrand && matchesQuery;
    });

    renderCatalog(filtered);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBrand = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value || "";
      applyFilters();
    });
  }

  renderCatalog(LAPTOP_CATALOG);
}

function initContactLinks() {
  const heroWaBtn = document.getElementById("hero-whatsapp-btn");
  if (heroWaBtn) {
    heroWaBtn.href = buildStoreWhatsAppUrl(
      `Hello ${STORE_CONFIG.storeName}, I would like to inquire about available laptops.`
    );
  }

  const mysticWaLink = document.getElementById("mystic-whatsapp-link");
  if (mysticWaLink) {
    mysticWaLink.href = buildDeveloperWhatsAppUrl(
      `Hello ${DEVELOPER_CONFIG.brandName}, I saw your work on Mirano's Tech and would like to build a website.`
    );
  }

  const copyBtn = document.getElementById("copy-dev-phone");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DEVELOPER_CONFIG.phoneDisplay);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 1800);
      } catch {
        copyBtn.textContent = DEVELOPER_CONFIG.phoneDisplay;
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initFiltersAndSearch();
  initContactLinks();
});
