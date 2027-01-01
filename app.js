(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const state = {
    category: "All",
    filtered: config.gallery.slice(),
    activeIndex: -1,
    columnCount: getColumnCount(),
    lastFocused: null,
    touchStartX: 0,
    touchStartY: 0
  };

  function getColumnCount() {
    const width = window.innerWidth;
    if (width <= 480) return 1;
    if (width <= 768) return 2;
    if (width <= 1024) return 3;
    return 4;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isPlaceholderEmail(email) {
    return !email || email.includes("[");
  }

  function isPlaceholderHandle(value) {
    return !value || value.includes("[");
  }

  function renderChrome() {
    document.title = `${config.name} — ${config.tagline || "Portfolio"}`;
    const siteName = document.getElementById("siteName");
    if (siteName) siteName.textContent = config.name;

    const nav = document.getElementById("siteNav");
    if (nav) {
      nav.innerHTML = "";
      config.navigation.forEach((item) => {
        const link = el("a", "", item.label);
        link.href = item.href;
        nav.appendChild(link);
      });
    }

    const summaryLine = document.getElementById("summaryLine");
    if (summaryLine) {
      const parts = (config.summary || []).filter(Boolean);
      summaryLine.textContent = parts.join("  |  ");
    }

    const aboutHeading = document.getElementById("aboutHeading");
    const bioText = document.getElementById("bioText");
    if (aboutHeading) aboutHeading.textContent = config.about.heading;
    if (bioText) bioText.textContent = config.about.bio;

    const aboutPdfLink = document.getElementById("aboutPdfLink");
    if (aboutPdfLink && config.contact.pdf) {
      aboutPdfLink.href = config.contact.pdf.url;
      aboutPdfLink.download = config.contact.pdf.filename || "";
      aboutPdfLink.textContent = config.contact.pdf.label;
    }

    const detailsHeading = document.getElementById("detailsHeading");
    const detailsList = document.getElementById("detailsList");
    if (detailsHeading) detailsHeading.textContent = config.details.heading;
    if (detailsList) {
      detailsList.innerHTML = "";
      config.details.items.forEach((item) => {
        const row = el("div", "detail-row");
        row.appendChild(el("dt", "", item.label));
        row.appendChild(el("dd", "", item.value));
        detailsList.appendChild(row);
      });
    }

    const creditsHeading = document.getElementById("creditsHeading");
    const creditsNote = document.getElementById("creditsNote");
    const creditsList = document.getElementById("creditsList");
    if (creditsHeading) creditsHeading.textContent = config.credits.heading;
    if (creditsNote) creditsNote.textContent = config.credits.note;
    if (creditsList) {
      creditsList.innerHTML = "";
      config.credits.items.forEach((item) => {
        const row = el("div", "credit-row");
        row.appendChild(el("span", "credit-role", item.role));
        row.appendChild(el("span", "credit-name", item.name));
        row.appendChild(el("span", "credit-project", item.project || ""));
        creditsList.appendChild(row);
      });
    }

    const contactHeading = document.getElementById("contactHeading");
    const contactNote = document.getElementById("contactNote");
    const contactLinks = document.getElementById("contactLinks");
    if (contactHeading) contactHeading.textContent = config.contact.heading;
    if (contactNote) contactNote.textContent = config.contact.note;
    if (contactLinks) {
      contactLinks.innerHTML = "";

      const emailWrap = el("div", "contact-item");
      emailWrap.appendChild(el("span", "contact-label", "Email"));
      if (isPlaceholderEmail(config.contact.email)) {
        emailWrap.appendChild(el("span", "contact-value", config.contact.email));
      } else {
        const emailLink = el("a", "contact-value", config.contact.email);
        emailLink.href = `mailto:${config.contact.email}`;
        emailWrap.appendChild(emailLink);
      }
      contactLinks.appendChild(emailWrap);

      const igWrap = el("div", "contact-item");
      igWrap.appendChild(el("span", "contact-label", "Instagram"));
      if (isPlaceholderHandle(config.contact.instagram.label)) {
        igWrap.appendChild(el("span", "contact-value", config.contact.instagram.label));
      } else {
        const igLink = el("a", "contact-value", config.contact.instagram.label);
        igLink.href = config.contact.instagram.url;
        igLink.target = "_blank";
        igLink.rel = "noopener noreferrer";
        igWrap.appendChild(igLink);
      }
      contactLinks.appendChild(igWrap);

      if (config.contact.pdf) {
        const pdfLink = el("a", "contact-pdf-btn", config.contact.pdf.label);
        pdfLink.href = config.contact.pdf.url;
        pdfLink.download = config.contact.pdf.filename || "";
        contactLinks.appendChild(pdfLink);
      }
    }

    const footerText = document.getElementById("footerText");
    if (footerText) footerText.textContent = config.footer.text;
  }

  function renderFilters() {
    const filterBar = document.getElementById("filterBar");
    if (!filterBar) return;
    filterBar.innerHTML = "";

    config.categories.forEach((category) => {
      const btn = el("button", "filter-btn", category);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      const active = state.category === category;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      if (active) btn.classList.add("is-active");

      btn.addEventListener("click", () => {
        if (state.category === category) return;
        state.category = category;
        state.filtered =
          category === "All"
            ? config.gallery.slice()
            : config.gallery.filter((item) => item.category === category);
        renderFilters();
        renderMasonry();
      });

      filterBar.appendChild(btn);
    });
  }

  function aspectWeight(aspect) {
    switch (aspect) {
      case "tall":
        return 1.5;
      case "portrait":
        return 1.33;
      case "editorial":
        return 1.25;
      case "square":
        return 1.0;
      case "landscape":
        return 0.75;
      default:
        return 1.33;
    }
  }

  function renderMasonry() {
    const grid = document.getElementById("masonryGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const cols = Math.max(1, state.columnCount);
    const colNodes = [];
    const colHeights = [];

    for (let i = 0; i < cols; i += 1) {
      const col = el("div", "masonry-column");
      colNodes.push(col);
      colHeights.push(0);
      grid.appendChild(col);
    }

    state.filtered.forEach((item, index) => {
      const card = el("button", "gallery-card");
      card.type = "button";
      card.dataset.aspect = item.aspect || "portrait";
      card.setAttribute("aria-label", `View ${item.caption || item.alt || item.category}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.caption || item.category;
      img.loading = index < 4 ? "eager" : "lazy";
      img.decoding = "async";

      img.addEventListener("error", () => {
        card.classList.add("gallery-card--missing");
        img.remove();
        card.textContent = `${item.category} — Replace ${item.src}`;
      });

      card.appendChild(img);
      card.addEventListener("click", () => openLightbox(index));

      // Place top row left-to-right first, then balance into shortest column.
      let targetCol = index < cols ? index : 0;
      if (index >= cols) {
        let minHeight = colHeights[0];
        for (let c = 1; c < cols; c += 1) {
          if (colHeights[c] < minHeight) {
            minHeight = colHeights[c];
            targetCol = c;
          }
        }
      }

      colNodes[targetCol].appendChild(card);
      colHeights[targetCol] += aspectWeight(item.aspect) + 0.12;
    });
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxStage = document.getElementById("lightboxStage");

  function updateLightbox() {
    const total = state.filtered.length;
    if (!total || state.activeIndex < 0) return;

    const item = state.filtered[state.activeIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || item.caption || "";
    lightboxCaption.textContent = item.caption || item.category || "";
    lightboxCounter.textContent = `${state.activeIndex + 1} / ${total}`;

    const showNav = total > 1;
    lightboxPrev.style.visibility = showNav ? "visible" : "hidden";
    lightboxNext.style.visibility = showNav ? "visible" : "hidden";
  }

  function openLightbox(index) {
    if (!state.filtered.length) return;
    state.lastFocused = document.activeElement;
    state.activeIndex = index;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    state.activeIndex = -1;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function stepLightbox(delta) {
    const total = state.filtered.length;
    if (total <= 1) return;
    state.activeIndex = (state.activeIndex + delta + total) % total;
    updateLightbox();
  }

  function bindEvents() {
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    lightboxNext.addEventListener("click", () => stepLightbox(1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target === lightboxStage) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });

    // Touch swipe support
    lightboxStage.addEventListener(
      "touchstart",
      (event) => {
        if (!event.changedTouches.length) return;
        state.touchStartX = event.changedTouches[0].clientX;
        state.touchStartY = event.changedTouches[0].clientY;
      },
      { passive: true }
    );

    lightboxStage.addEventListener(
      "touchend",
      (event) => {
        if (!event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - state.touchStartX;
        const dy = event.changedTouches[0].clientY - state.touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    // Responsive masonry column update
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextCols = getColumnCount();
        if (nextCols !== state.columnCount) {
          state.columnCount = nextCols;
          renderMasonry();
        }
      }, 120);
    });

    // Highlight active section in nav
    const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-25% 0px -60% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  renderChrome();
  renderFilters();
  renderMasonry();
  bindEvents();
})();
