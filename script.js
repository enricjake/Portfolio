const MOBILE_BREAKPOINT = 768;
const SCROLL_THRESHOLDS = {
  backTop: 400,
  headerScrolled: 50,
  timelineProgress: 0.65,
  revealTrigger: 0.62,
  nearPageBottom: 40,
};

const FALLBACK_IMG = `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="400" height="200">
    <rect width="400" height="200" fill="#1a1a1a"/>
    <text x="50%" y="50%" fill="#888888" font-family="sans-serif" font-size="20"
      text-anchor="middle" dominant-baseline="middle">Preview</text>
  </svg>
`)}`;

const elements = {
  projectList: document.getElementById("projectList"),
  mainNav: document.getElementById("mainNav"),
  mobileMenuToggle: document.getElementById("mobileMenuToggle"),
  backTop: document.getElementById("backTop"),
  thankYouModal: document.getElementById("thankYouModal"),
  closeModalBtn: document.getElementById("closeModal"),
  contactForm: document.getElementById("contactForm"),
  year: document.getElementById("year"),
  header: document.querySelector("header"),
  navLinks: document.querySelectorAll("nav a"),
  sections: document.querySelectorAll("section[id]"),
  timeline: document.querySelector(".timeline"),
  timelineProgress: document.getElementById("timelineProgress"),
  fadeSections: [...document.querySelectorAll("section[id]")],
};

async function loadProjects() {
  try {
    const res = await fetch("projects.json");
    if (!res.ok) throw new Error("Failed to load projects");
    return await res.json();
  } catch (err) {
    console.error("Project load failed:", err);
    return [];
  }
}

function renderProjects(projects) {
  if (!elements.projectList) return;

  elements.projectList.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("a");
    card.className = "project-card" + (project.featured ? " featured" : "");
    card.dataset.reveal = "card";
    card.href = project.link;
    card.target = "_blank";
    card.rel = "noopener";

    const img = document.createElement("img");
    img.className = "project-image image-loading";
    img.loading = "lazy";
    img.alt = project.title;
    img.src = project.img;
    img.onload = () => img.classList.remove("image-loading");
    img.onerror = () => {
      img.src = FALLBACK_IMG;
      img.onerror = null;
    };
    card.appendChild(img);

    const content = document.createElement("div");
    content.className = "project-content";

    const h3 = document.createElement("h3");
    h3.textContent = project.title;
    content.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = project.description;
    content.appendChild(p);

    const tech = document.createElement("div");
    tech.className = "project-tech";
    project.technologies.forEach((t) => {
      const span = document.createElement("span");
      span.textContent = t;
      tech.appendChild(span);
    });
    content.appendChild(tech);
    card.appendChild(content);

    elements.projectList.appendChild(card);
    setupCardTilt(card);
  });
}

function setupCardTilt(card) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let frame = null;
  let lastX = 0;
  let lastY = 0;

  card.addEventListener("mouseenter", () => {
    card.classList.add("tilting");
    card.classList.remove("tilt-reset");
  });

  card.addEventListener("mousemove", (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      const rect = card.getBoundingClientRect();
      const rotateX = (((lastY - rect.top) / rect.height) - 0.5) * -6;
      const rotateY = (((lastX - rect.left) / rect.width) - 0.5) * 6;
      card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    });
  });

  card.addEventListener("mouseleave", () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
    }
    card.classList.remove("tilting");
    card.classList.add("tilt-reset");
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
    setTimeout(() => card.classList.remove("tilt-reset"), 450);
  });
}

function scrollToSection(e) {
  const href = this.getAttribute("href");
  if (!href || !href.startsWith("#")) return;
  e.preventDefault();
  const target = document.querySelector(href);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleMobileMenu() {
  if (!elements.mainNav || !elements.mobileMenuToggle) return;

  const isActive = elements.mainNav.classList.toggle("active");
  elements.mobileMenuToggle.setAttribute("aria-expanded", isActive);
}

function closeMobileMenu() {
  if (
    window.innerWidth <= MOBILE_BREAKPOINT &&
    elements.mainNav?.classList.contains("active")
  ) {
    elements.mainNav.classList.remove("active");
    elements.mobileMenuToggle?.setAttribute("aria-expanded", "false");
  }
}

function handleDocumentClick(e) {
  if (
    !elements.mainNav?.contains(e.target) &&
    !elements.mobileMenuToggle?.contains(e.target)
  ) {
    closeMobileMenu();
  }
}

function handleScroll() {
  const scrollY = window.scrollY;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (elements.backTop) {
    elements.backTop.classList.toggle("visible", scrollY > SCROLL_THRESHOLDS.backTop);
  }

  if (elements.header) {
    elements.header.classList.toggle(
      "scrolled",
      scrollY > SCROLL_THRESHOLDS.headerScrolled
    );
  }

  updateTimelineProgress(prefersReducedMotion);
  updateSectionFades(prefersReducedMotion);
}

function updateSectionFades(prefersReducedMotion) {
  const cssScrollDriven =
    !prefersReducedMotion &&
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("animation-timeline: view(block)");

  if (cssScrollDriven) return;

  const vh = window.innerHeight;
  const scrollY = window.scrollY;
  const sections = elements.fadeSections;
  if (!sections.length) return;

  const t = sections.slice(0, -1).map((s, i) => {
    const boundaryY = s.offsetTop + s.offsetHeight - scrollY;
    const zoneStart =
      i === 0 && s.offsetHeight < vh ? s.offsetHeight : vh * 0.78;
    return Math.min(1, Math.max(0, (zoneStart - boundaryY) / (vh * 0.56)));
  });

  sections.forEach((s, i) => {
    const enterF = i === 0 ? 1 : t[i - 1];
    const exitF = i === sections.length - 1 ? 1 : 1 - t[i];
    const f = Math.min(enterF, exitF);
    s.style.opacity = (0.05 + 0.95 * f).toFixed(3);
    const dy = prefersReducedMotion
      ? 0
      : (1 - enterF) * 44 - (1 - exitF) * 44;
    s.style.transform = `translateY(${dy.toFixed(1)}px)`;
  });
}

function updateTimelineProgress(prefersReducedMotion) {
  const tl = elements.timeline;
  const bar = elements.timelineProgress;
  if (!tl || !bar) return;
  if (prefersReducedMotion) {
    bar.style.transform = "scaleY(1)";
    return;
  }
  const rect = tl.getBoundingClientRect();
  if (!rect.height) return;
  const progress = Math.min(
    1,
    Math.max(
      0,
      (window.innerHeight * SCROLL_THRESHOLDS.timelineProgress - rect.top) /
        rect.height
    )
  );
  bar.style.transform = `scaleY(${progress})`;
}

async function handleFormSubmit(e) {
  e.preventDefault();
  if (!elements.contactForm) return;

  const inputs = elements.contactForm.querySelectorAll(
    "input[required], textarea[required]"
  );
  let hasError = false;

  inputs.forEach((input) => {
    input.classList.remove("error");
    void input.offsetWidth;
    if (!input.value.trim()) {
      input.classList.add("error");
      hasError = true;
      input.addEventListener(
        "animationend",
        () => input.classList.remove("error"),
        { once: true }
      );
    }
  });

  if (hasError) return;

  const btn = elements.contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = "Sending...";
  btn.disabled = true;

  try {
    const res = await fetch(elements.contactForm.action, {
      method: "POST",
      body: new FormData(elements.contactForm),
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      elements.contactForm.reset();
      showModal();
    } else throw new Error();
  } catch (err) {
    console.error("Form submission failed:", err);
    elements.contactForm.querySelector(".form-error")?.remove();
    const errorEl = document.createElement("p");
    errorEl.className = "form-error";
    errorEl.textContent = "Failed to send. Please try again.";
    elements.contactForm.prepend(errorEl);
    setTimeout(() => errorEl.remove(), 5000);
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}

function showModal() {
  elements.thankYouModal?.classList.add("active");
}

function hideModal() {
  elements.thankYouModal?.classList.remove("active");
}

const REVEAL_DURATIONS = {
  hero: 1150,
  title: 850,
  rise: 950,
  card: 1050,
  item: 900,
  media: 1150,
};

const pendingReveals = new Set();
const claimedReveals = new Set();
let sweepTimer = null;

function settleReveal(el) {
  pendingReveals.delete(el);
  claimedReveals.add(el);
  el.style.removeProperty("--d");
  el.classList.add("is-in", "settled");
}

function sweepPassedReveals() {
  const vh = window.innerHeight;
  const nearPageBottom =
    window.scrollY + vh >= document.documentElement.scrollHeight - SCROLL_THRESHOLDS.nearPageBottom;
  pendingReveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) settleReveal(el);
    else if (
      rect.bottom > 0 &&
      (rect.top < vh * SCROLL_THRESHOLDS.revealTrigger || nearPageBottom)
    )
      playReveal(el, 0);
  });
}

function scheduleSweep() {
  clearTimeout(sweepTimer);
  sweepTimer = setTimeout(sweepPassedReveals, 180);
}

function playReveal(el, delay) {
  if (claimedReveals.has(el)) return;
  claimedReveals.add(el);
  pendingReveals.delete(el);

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const duration = prefersReducedMotion
    ? 350
    : REVEAL_DURATIONS[el.dataset.reveal] || 950;
  const effectiveDelay = prefersReducedMotion ? 0 : delay;

  el.style.setProperty("--d", `${effectiveDelay}ms`);
  void el.offsetWidth;
  el.classList.add("is-in");

  let finished = false;
  const onEnd = (e) => {
    if (e.propertyName !== "opacity") return;
    finish();
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    el.removeEventListener("transitionend", onEnd);
    el.classList.add("settled");
    el.style.removeProperty("--d");
  };
  el.addEventListener("transitionend", onEnd);
  setTimeout(finish, duration + effectiveDelay + 250);
}

function setupAnimations() {
  const revealEls = [...document.querySelectorAll("[data-reveal]")];
  revealEls.forEach((el) => pendingReveals.add(el));

  if (typeof window.IntersectionObserver !== "function") {
    revealEls.forEach(settleReveal);
  } else {
    const order = new Map(revealEls.map((el, i) => [el, i]));

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => order.get(a.target) - order.get(b.target));

        entering.forEach((entry, i) => {
          playReveal(entry.target, Math.min(i * 70, 350));
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -38% 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    setTimeout(sweepPassedReveals, 400);
    window.addEventListener("scrollend", sweepPassedReveals, { passive: true });
  }

  setupScrollspy();
}

function setupScrollspy() {
  if (typeof window.IntersectionObserver !== "function") return;
  const links = new Map(
    [...elements.navLinks].map((a) => [
      a.getAttribute("href")?.slice(1),
      a,
    ])
  );
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link, id) => {
          const active = id === entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  elements.sections.forEach((s) => spy.observe(s));
}

const debounce = (fn, ms) => {
  let id;
  return (...a) => (clearTimeout(id), (id = setTimeout(fn, ms, ...a)));
};

function updateEdmontonTime() {
  const el = document.getElementById("edmontonTime");
  if (!el) return;
  try {
    const now = new Date().toLocaleString("en-CA", {
      timeZone: "America/Edmonton",
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
    el.textContent = now + " — Edmonton, AB";
  } catch (err) {
    el.textContent = "Edmonton, AB";
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  document.documentElement.classList.add("js");
  if (elements.year) elements.year.textContent = new Date().getFullYear();
  updateEdmontonTime();
  setInterval(updateEdmontonTime, 60000);

  const projects = await loadProjects();
  renderProjects(projects);
  setupAnimations();

  elements.mobileMenuToggle?.addEventListener("click", toggleMobileMenu);
  elements.navLinks.forEach((link) =>
    link.addEventListener("click", (e) => {
      scrollToSection.call(link, e);
      closeMobileMenu();
    })
  );
  document.addEventListener("click", handleDocumentClick);

  elements.contactForm?.addEventListener("submit", handleFormSubmit);

  elements.closeModalBtn?.addEventListener("click", hideModal);
  elements.thankYouModal?.addEventListener("click", (e) =>
    e.target === elements.thankYouModal && hideModal()
  );
  document.addEventListener("keydown", (e) => e.key === "Escape" && hideModal());

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      scheduleSweep();
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(() => {
          handleScroll();
          scrollTicking = false;
        });
      }
    },
    { passive: true }
  );
  handleScroll();

  elements.backTop?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  window.addEventListener(
    "resize",
    debounce(() => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        elements.mainNav?.classList.remove("active");
      }
      handleScroll();
    }, 150)
  );
});