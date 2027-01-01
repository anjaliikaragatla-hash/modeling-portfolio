(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const state = {
    columnCount: getColumnCount(),
    activeOutfitIndex: -1,
    lastFocused: null
  };

  function getColumnCount() {
    const count = (config.outfits || []).length;
    const width = window.innerWidth;
    let maxCols = 4;
    if (width <= 480) maxCols = 1;
    else if (width <= 768) maxCols = 2;
    else if (width <= 1024) maxCols = 3;
    return Math.max(1, Math.min(maxCols, count || 1));
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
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

  function renderChrome() {
    document.title = `${config.name} — ${config.tagline || "Portfolio"}`;

    const eyebrow = document.getElementById("siteEyebrow");
    if (eyebrow && config.eyebrow) eyebrow.textContent = config.eyebrow;

    const siteName = document.getElementById("siteName");
    if (siteName) siteName.textContent = config.name;

    const summaryLine = document.getElementById("summaryLine");
    if (summaryLine) {
      summaryLine.textContent = (config.summary || []).filter(Boolean).join("  ·  ");
    }

    const nav = document.getElementById("siteNav");
    if (nav) {
      nav.innerHTML = "";
      config.navigation.forEach((item, idx) => {
        const link = el("a", idx === 0 ? "is-active" : "", item.label);
        link.href = item.href;
        nav.appendChild(link);
      });
    }

    const aboutIndex = document.getElementById("aboutIndex");
    const aboutHeading = document.getElementById("aboutHeading");
    const bioStatement = document.getElementById("bioStatement");
    const bioText = document.getElementById("bioText");
    if (aboutIndex && config.about.index) aboutIndex.textContent = config.about.index;
    if (aboutHeading) aboutHeading.textContent = config.about.heading;
    if (bioStatement) bioStatement.textContent = config.about.statement || "";
    if (bioText) bioText.textContent = config.about.bio || "";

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

    const contactIndex = document.getElementById("contactIndex");
    const contactHeading = document.getElementById("contactHeading");
    const contactNote = document.getElementById("contactNote");
    const contactLinks = document.getElementById("contactLinks");
    if (contactIndex && config.contact.index) contactIndex.textContent = config.contact.index;
    if (contactHeading) contactHeading.textContent = config.contact.heading;
    if (contactNote) contactNote.textContent = config.contact.note;
    if (contactLinks) {
      contactLinks.innerHTML = "";

      const emailWrap = el("div", "contact-item");
      emailWrap.appendChild(el("span", "contact-label", "Email"));
      const emailLink = el("a", "contact-value", config.contact.email);
      emailLink.href = `mailto:${config.contact.email}`;
      emailWrap.appendChild(emailLink);
      contactLinks.appendChild(emailWrap);

      const igWrap = el("div", "contact-item");
      igWrap.appendChild(el("span", "contact-label", "Instagram"));
      const igLink = el("a", "contact-value", config.contact.instagram.label);
      igLink.href = config.contact.instagram.url;
      igLink.target = "_blank";
      igLink.rel = "noopener noreferrer";
      igWrap.appendChild(igLink);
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

    config.outfits.forEach((outfit, index) => {
      const photos = outfit.photos || [];
      if (!photos.length) return;
      const cover = photos[0];
      const count = photos.length;

      const card = el("button", "outfit-card");
      card.type = "button";
      card.dataset.aspect = outfit.aspect || "portrait";
      card.setAttribute(
        "aria-label",
        `Open ${outfit.title} (${count} ${count === 1 ? "photo" : "photos"})`
      );

      const stack = el("div", "outfit-frame-stack");
      const frame = el("div", "outfit-cover");

      const img = document.createElement("img");
      img.src = cover.src;
      img.alt = cover.alt || outfit.title;
      img.loading = index < 4 ? "eager" : "lazy";
      img.decoding = "async";

      img.addEventListener("error", () => {
        frame.classList.add("outfit-cover--missing");
        img.remove();
        frame.textContent = `${outfit.title} — Replace ${cover.src}`;
      });

      frame.appendChild(img);

      if (count > 1) {
        const badge = el("span", "outfit-badge");
        badge.appendChild(el("span", "outfit-badge-icon"));
        badge.appendChild(el("span", "", `${count} photos`));
        frame.appendChild(badge);
      }

      stack.appendChild(frame);
      card.appendChild(stack);

      const meta = el("div", "outfit-meta");
      meta.appendChild(el("span", "outfit-title", outfit.title));
      const hintText = count > 1 ? `+${count - 1} more — view` : "View look";
      meta.appendChild(el("span", "outfit-hint", hintText));
      card.appendChild(meta);

      card.addEventListener("click", () => openOutfit(index));

      // Place first row left-to-right, then balance remaining looks into shortest column.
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
      colHeights[targetCol] += aspectWeight(outfit.aspect) + 0.25;
    });
  }

  // Scrollable outfit modal
  const modal = document.getElementById("outfitModal");
  const modalCount = document.getElementById("modalCount");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalScroll = document.getElementById("modalScroll");
  const modalGallery = document.getElementById("modalGallery");
  const modalClose = document.getElementById("modalClose");
  const modalPrevOutfit = document.getElementById("modalPrevOutfit");
  const modalNextOutfit = document.getElementById("modalNextOutfit");
  const modalNextOutfitBottom = document.getElementById("modalNextOutfitBottom");
  const modalBackToTop = document.getElementById("modalBackToTop");

  function renderModalContent() {
    const outfit = config.outfits[state.activeOutfitIndex];
    if (!outfit) return;
    const photos = outfit.photos || [];

    modalCount.textContent = `${pad(state.activeOutfitIndex + 1)} / ${pad(config.outfits.length)}  ·  ${photos.length} ${photos.length === 1 ? "photo" : "photos"}`;
    modalTitle.textContent = outfit.title;
    modalSubtitle.textContent = outfit.subtitle || `${outfit.title} — Complete Series`;

    modalGallery.innerHTML = "";
    photos.forEach((photo, i) => {
      const figure = el("figure", "modal-figure");
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || `${outfit.title} photo ${i + 1}`;
      img.loading = i < 2 ? "eager" : "lazy";
      img.decoding = "async";
      figure.appendChild(img);

      const cap = el("figcaption", "modal-figcaption");
      cap.appendChild(el("span", "modal-fig-num", `${pad(i + 1)} / ${pad(photos.length)}`));
      cap.appendChild(el("span", "modal-fig-label", photo.caption || ""));
      figure.appendChild(cap);

      modalGallery.appendChild(figure);
    });

    modalScroll.scrollTop = 0;
  }

  function openOutfit(index) {
    if (!config.outfits[index]) return;
    state.lastFocused = document.activeElement;
    state.activeOutfitIndex = index;
    renderModalContent();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalScroll.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    state.activeOutfitIndex = -1;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function stepOutfit(delta) {
    const total = config.outfits.length;
    if (total <= 1) return;
    state.activeOutfitIndex = (state.activeOutfitIndex + delta + total) % total;
    renderModalContent();
  }

  function bindEvents() {
    modalClose.addEventListener("click", closeModal);
    modalPrevOutfit.addEventListener("click", () => stepOutfit(-1));
    modalNextOutfit.addEventListener("click", () => stepOutfit(1));
    modalNextOutfitBottom.addEventListener("click", () => stepOutfit(1));
    modalBackToTop.addEventListener("click", () => {
      modalScroll.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeModal();
    });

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

    // Active section underline in nav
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
  renderMasonry();
  bindEvents();
})();
