// ==============================
// PAGE LOADER
// ==============================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.add("loaded");
    }, 600);
  }
});

// ==============================
// MOBILE MENU TOGGLE
// ==============================
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !expanded);
    nav.classList.toggle("open");
  });
}

// ==============================
// BACK TO TOP BUTTON
// ==============================
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==============================
// FOOTER YEAR
// ==============================
const yearSpan = document.getElementById("year-events") || document.querySelector("[data-year]");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ==============================
// EVENT MODAL
// ==============================
const eventModal = document.getElementById("eventModal");
const eventCards = document.querySelectorAll(".event-card");

if (eventModal && eventCards.length) {
  const modalTitle = document.getElementById("eventModalTitle");
  const modalTime = document.getElementById("ModalTime");
  const modalLoc = document.getElementById("ModalLoc");
  const modalDesc = document.getElementById("ModalDesc");
  const modalCloseBtns = document.querySelectorAll(".modal-close");

  eventCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      const target = e.target;
      if (target.classList.contains("js-open-event") || card.classList.contains("event-card")) {
        const data = card.dataset.event ? JSON.parse(card.dataset.event) : null;
        if (data && modalTitle && modalTime && modalLoc && modalDesc) {
          modalTitle.textContent = data.title || "Event Details";
          modalTime.textContent = data.time || "";
          modalLoc.textContent = data.loc || "";
          modalDesc.textContent = data.desc || "";
        }
        eventModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }
    });
  });

  // Close modal (buttons + outside click)
  modalCloseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      eventModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });
  });

  eventModal.addEventListener("click", (e) => {
    if (e.target === eventModal) {
      eventModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });
}

// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================
const revealElements = document.querySelectorAll(".reveal, .event-card, .schedule-grid");
if (revealElements.length) {
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach((el) => {
      const positionFromTop = el.getBoundingClientRect().top;
      if (positionFromTop < windowHeight - 100) {
        el.classList.add("visible");
      }
    });
  }
  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
}

// ==============================
// EVENT CARD HOVER EFFECTS
// ==============================
if (eventCards.length) {
  eventCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.removeProperty("--x");
      card.style.removeProperty("--y");
    });
  });
}
