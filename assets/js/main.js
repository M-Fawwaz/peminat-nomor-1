/* ==========================================================================
   PEMINAT NOMOR 1 APRILL — main.js
   Interaksi kecil yang bikin halaman ini hidup, tanpa drama.
   ========================================================================== */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* ------------------------------------------------------------------------
     Header, scroll progress, active nav, dark header tint
     ------------------------------------------------------------------------ */
  const header = $("#siteHeader");
  const scrollProgress = $("#scrollProgress");
  const navLinks = $$(".nav-link");
  const sectionIds = ["alasan", "pesan", "kartu", "penutup"];
  const navSections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const darkSections = [$("#pesan")].filter(Boolean);

  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle("is-scrolled", y > 18);

      const probe = 42;
      const overDark = y > 18 && darkSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probe && rect.bottom >= probe;
      });
      header.classList.toggle("is-dark", overDark);
    }

    if (scrollProgress) {
      const ratio = max > 0 ? clamp(y / max, 0, 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    let current = "";
    const marker = y + window.innerHeight * 0.4;
    navSections.forEach((section) => {
      if (marker >= section.offsetTop) current = section.id;
    });

    navLinks.forEach((link) => {
      const active = link.dataset.section === current;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateScrollUI();
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const revealItems = $$(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("in-view"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ------------------------------------------------------------------------
     Envelope & letter
     ------------------------------------------------------------------------ */
  const letterShell = $("#letterShell");
  const openLetterBtn = $("#openLetter");
  const envelope = $("#envelope");
  const letterPaper = $("#letterPaper");
  const closeLetterBtn = $("#closeLetter");
  const letterTitle = $("#letterTitle");

  let letterOpen = false;
  let letterBusy = false;
  let letterResizeRaf = 0;

  function closedLetterHeight() {
    if (!openLetterBtn) return 390;
    return Math.round(openLetterBtn.offsetHeight + 24);
  }

  function openLetterHeight() {
    if (!letterPaper) return 760;
    return Math.ceil(letterPaper.offsetHeight);
  }

  function updateLetterHeight() {
    if (!letterShell || letterBusy) return;
    letterShell.style.height = `${letterOpen ? openLetterHeight() : closedLetterHeight()}px`;
  }

  function focusLetterTitle() {
    if (!letterTitle) return;
    try {
      letterTitle.focus({ preventScroll: true });
    } catch (error) {
      letterTitle.focus();
    }
  }

  function openLetterFlow() {
    if (!letterShell || !openLetterBtn || !envelope || !letterPaper) return;
    if (letterOpen || letterBusy) return;

    letterBusy = true;
    openLetterBtn.disabled = true;
    openLetterBtn.setAttribute("aria-expanded", "true");
    envelope.classList.add("is-opening");

    const openingDelay = reduceMotion ? 60 : 880;

    window.setTimeout(() => {
      letterOpen = true;
      letterBusy = false;
      letterShell.classList.remove("is-opening");
      letterShell.classList.add("is-open");
      letterShell.dataset.state = "open";
      letterPaper.removeAttribute("inert");
      letterShell.style.height = `${openLetterHeight()}px`;

      window.setTimeout(
        () => {
          focusLetterTitle();
          const headerOffset = window.innerWidth < 700 ? 78 : 96;
          const top = letterShell.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        },
        reduceMotion ? 10 : 250
      );
    }, openingDelay);
  }

  function closeLetterFlow() {
    if (!letterShell || !openLetterBtn || !envelope || !letterPaper) return;
    if (!letterOpen || letterBusy) return;

    letterBusy = true;
    letterOpen = false;
    letterShell.classList.remove("is-open");
    letterShell.dataset.state = "closed";
    letterPaper.setAttribute("inert", "");
    envelope.classList.remove("is-opening");
    openLetterBtn.disabled = false;
    openLetterBtn.setAttribute("aria-expanded", "false");
    letterShell.style.height = `${closedLetterHeight()}px`;

    window.setTimeout(
      () => {
        letterBusy = false;
        letterShell.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        try {
          openLetterBtn.focus({ preventScroll: true });
        } catch (error) {
          openLetterBtn.focus();
        }
      },
      reduceMotion ? 30 : 560
    );
  }

  if (letterShell) {
    letterShell.style.height = `${closedLetterHeight()}px`;

    if (openLetterBtn) openLetterBtn.addEventListener("click", openLetterFlow);
    if (closeLetterBtn) closeLetterBtn.addEventListener("click", closeLetterFlow);

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && letterOpen) closeLetterFlow();
    });

    window.addEventListener("resize", () => {
      window.cancelAnimationFrame(letterResizeRaf);
      letterResizeRaf = window.requestAnimationFrame(updateLetterHeight);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateLetterHeight).catch(() => {});
    }
    window.addEventListener("load", updateLetterHeight);
  }

  /* ------------------------------------------------------------------------
     Fan card flip
     ------------------------------------------------------------------------ */
  const ticket = $("#ticket");
  const ticketHint = $("#ticketHint");
  const flipTicketBtn = $("#flipTicket");
  const ticketFront = ticket ? $(".ticket-front", ticket) : null;
  const ticketBack = ticket ? $(".ticket-back", ticket) : null;

  function setTicketFlipped(nextFlipped) {
    if (!ticket) return;

    ticket.classList.toggle("is-flipped", nextFlipped);

    if (ticketFront) ticketFront.setAttribute("aria-hidden", String(nextFlipped));
    if (ticketBack) ticketBack.setAttribute("aria-hidden", String(!nextFlipped));
    if (flipTicketBtn) flipTicketBtn.setAttribute("aria-pressed", String(nextFlipped));

    if (ticketHint) {
      ticketHint.textContent = nextFlipped ? "Balik ke depan" : "Balik kartunya";
    }
  }

  function toggleTicket() {
    if (!ticket) return;
    setTicketFlipped(!ticket.classList.contains("is-flipped"));
  }

  if (ticket) ticket.addEventListener("click", toggleTicket);
  if (flipTicketBtn) flipTicketBtn.addEventListener("click", toggleTicket);

  /* ------------------------------------------------------------------------
     Cap pengumuman + star confetti
     (interaksi buat seru-seruan, bukan minta jawaban atau keputusan apa pun)
     ------------------------------------------------------------------------ */
  const stampBox = $("#stampBox");
  const stampBtn = $("#stampBtn");
  const stampBtnLabel = stampBtn ? $(".stamp-btn-label", stampBtn) : null;
  const stampBtnIcon = stampBtn ? $(".stamp-btn-icon", stampBtn) : null;
  const stampStatus = $("#stampStatus");
  const stampSeal = $("#stampSeal");

  let stamped = false;
  const confettiColors = ["#1e1b18", "#fffdf8", "#f5c95b", "#2947d6", "#fffdf8", "#14110f"];
  const confettiShapes = ["★", "✦", "★", "●", "✦", "★"];

  function spawnConfetti(originX, originY) {
    if (reduceMotion) return;

    const count = window.innerWidth < 600 ? 22 : 34;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("span");
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 2;
      const distance = 90 + Math.random() * 230;
      const duration = 1 + Math.random() * 0.65;
      const size = 10 + Math.random() * 18;

      piece.className = "confetti-piece";
      piece.textContent = confettiShapes[i % confettiShapes.length];
      piece.setAttribute("aria-hidden", "true");
      piece.style.setProperty("--x", `${originX}px`);
      piece.style.setProperty("--y", `${originY}px`);
      piece.style.setProperty("--tx", `${(Math.cos(angle) * distance).toFixed(1)}px`);
      piece.style.setProperty("--ty", `${(Math.sin(angle) * distance).toFixed(1)}px`);
      piece.style.setProperty("--rot", `${(Math.random() * 300 - 150).toFixed(0)}deg`);
      piece.style.setProperty("--scale", (0.8 + Math.random() * 0.5).toFixed(2));
      piece.style.setProperty("--dur", `${duration.toFixed(2)}s`);
      piece.style.setProperty("--size", `${size.toFixed(0)}px`);
      piece.style.setProperty("--color", confettiColors[i % confettiColors.length]);

      piece.addEventListener(
        "animationend",
        () => {
          piece.remove();
        },
        { once: true }
      );

      window.setTimeout(() => piece.remove(), (duration + 0.6) * 1000);
      fragment.appendChild(piece);
    }

    document.body.appendChild(fragment);
  }

  if (stampBtn) {
    stampBtn.addEventListener("click", () => {
      if (stamped) return;
      stamped = true;

      if (stampBox) stampBox.classList.add("is-stamped");
      stampBtn.classList.add("is-stamped");
      stampBtn.setAttribute("aria-disabled", "true");

      if (stampBtnLabel) stampBtnLabel.textContent = "Tercap";
      if (stampBtnIcon) stampBtnIcon.textContent = "✓";

      if (stampStatus) {
        stampStatus.textContent =
          "Udah dicap. Peminat nomor 1 Aprill, aktif selamanya. Nggak perlu dijawab—ini udah final.";
      }

      const sealRect = stampSeal ? stampSeal.getBoundingClientRect() : stampBox.getBoundingClientRect();
      const boxRect = stampBox ? stampBox.getBoundingClientRect() : stampBtn.getBoundingClientRect();
      const originX = stampSeal ? sealRect.left + sealRect.width / 2 : boxRect.left + boxRect.width / 2;
      const originY = stampSeal ? sealRect.top + sealRect.height / 2 : boxRect.top + 20;
      spawnConfetti(originX, originY);
    });
  }

  window.addEventListener("load", requestScrollUpdate);
})();
