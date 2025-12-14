// script.js
document.addEventListener("DOMContentLoaded", () => {
  // ===== LOGO CLICK -> SCROLL TO TOP =====
  const logoLink = document.querySelector(".nav-left");
  if (logoLink) {
    logoLink.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ===== SMOOTH SCROLL (ALL NAV LINKS) =====
  const yOffset = -80;

  function smoothScrollTo(id) {
    const section = document.getElementById(id);
    if (!section) return;

    const elementY = section.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: elementY + yOffset, behavior: "smooth" });
  }

  // About
  const aboutLink = document.getElementById("about-link");
  if (aboutLink) {
    aboutLink.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo("about");
    });
  }

  // Other links by href
  const navMap = {
    "#education-tour": "education-tour",
    "#projects": "projects",
    "#contact": "contact",
  };

  Object.keys(navMap).forEach((href) => {
    const link = document.querySelector(`a[href="${href}"]`);
    if (!link) return;

    link.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(navMap[href]);
    });
  });

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ===== EDU MODALS (icon + whole card clickable) =====
  function openEduModal(modalKey) {
    const modal = document.getElementById(`modal-${modalKey}`);
    if (!modal) return;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // open via popout icon
  document.querySelectorAll(".edu-popout").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openEduModal(btn.dataset.modal);
    });
  });

  // open via whole card
  document.querySelectorAll(".edu-item").forEach((card) => {
    card.addEventListener("click", () => {
      const btn = card.querySelector(".edu-popout");
      if (!btn) return;
      openEduModal(btn.dataset.modal);
    });
  });

  // close via X or backdrop click (for ALL modals)
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-close")) {
      const modal = e.target.closest(".modal-backdrop");
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (e.target.classList.contains("modal-backdrop")) {
      e.target.classList.remove("is-open");
      e.target.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

  // close on ESC (for ALL modals)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const openModal = document.querySelector(".modal-backdrop.is-open");
    if (!openModal) return;

    openModal.classList.remove("is-open");
    openModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("navMenu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Optional: close menu after clicking a link
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });
});
 