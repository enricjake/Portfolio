const MOBILE_BREAKPOINT = 768;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const REVEAL_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200">' +
  '<rect width="400" height="200" fill="#1a1a1a"/>' +
  '<text x="50%" y="50%" fill="#888888" font-family="sans-serif" font-size="20" ' +
  'text-anchor="middle" dominant-baseline="middle">Preview</text></svg>'
);

const projects = [
{
title: "WinSet – Windows Toolkit",
description: "Windows configuration toolkit in Rust — export/import settings with one click, one-click presets (gaming, privacy, performance), and Winget app backup/restore. The project closest to endpoint administration work.",
link: "https://github.com/enricjake/WinSet",
technologies: ["Rust", "eframe", "Win32"],
category: "desktop",
featured: true,
img: "https://wallpapercave.com/wp/wp9378857.jpg"
},
{
title: "Bongolicious Cat",
description: "Addictive cat clicker with upgrades & prestige system.",
link: "https://enricjake.github.io/BongoliciousCat/",
technologies: ["JavaScript", "Canvas", "CSS"],
category: "web",
featured: false,
img: "https://wallpapers-clan.com/wp-content/uploads/2024/03/bongo-cat-meme-gif-desktop-wallpaper-preview.gif"
},
{
title: "Simple Trivia",
description: "Multi-category quiz with local high-score storage.",
link: "https://enricjake.github.io/SimpleTriviaGame/",
technologies: ["JavaScript", "DOM", "Web Storage"],
category: "web",
featured: false,
img: "https://media.istockphoto.com/id/1469754711/vector/trivia-time-neon-sign-geometric-frame-decoration-quiz-show-label-on-brick-wall-vector-stock.jpg?s=612x612&w=0&k=20&c=7D-_PFacHKOD6pGYMaLa0FkR9PdKjXqmb1zZ4tIhEDQ="
},
{
title: "Weather Electron",
description: "Cross-platform desktop weather with city search.",
link: "https://enricjake.github.io/SimpleWeatherApp/",
technologies: ["Electron", "JS", "HTML"],
category: "desktop",
featured: false,
img: "https://blog.afi.io/content/images/size/w2000/2025/04/gg-weather-icon-1--1-.png"
},
{
title: "1942 — Arcade Shooter",
description: "Browser-based tribute to Capcom's classic 1942 with barrel roll, combos & procedural audio.",
link: "https://enricjake.github.io/1942/",
technologies: ["HTML5 Canvas", "JavaScript", "Web Audio API"],
category: "web",
featured: false,
img: "https://upload.wikimedia.org/wikipedia/en/5/52/1942_arcade_flyer.png"
},
{
title: "CONTRA — Jungle Run & Gun",
description: "Browser tribute to Konami's classic Contra with 8-directional aiming, 5 weapons, multi-level platforms & 3 stages.",
link: "https://enricjake.github.io/Contra/",
technologies: ["HTML5 Canvas", "JavaScript", "CSS"],
category: "web",
featured: false,
    img: "https://upload.wikimedia.org/wikipedia/en/6/65/Contra_cover.jpg"
  },
  {
    title: "Track & Field — 100m Dash",
    description: "Faithful 1:1 NES clone of Konami's classic sports game with alternating-button running physics and procedural Web Audio.",
    link: "https://enricjake.github.io/Track-Field/",
    technologies: ["HTML5 Canvas", "JavaScript", "Web Audio API"],
    category: "web",
    featured: false,
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1e/Track%26Field_arcadeflyer.png/250px-Track%26Field_arcadeflyer.png"
  },
  {
    title: "Neon Dasher",
    description: "Fast-paced neon arcade dodger — evade red obstacles and chase high scores.",
    link: "https://enricjake.github.io/Neon-Dasher/",
    technologies: ["HTML5 Canvas", "JavaScript", "CSS"],
    category: "web",
    featured: false,
    img: "assets/neon-dasher.png"
  }
];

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
fadeSections: document.querySelectorAll("section[id]")
};

function renderProjects() {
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
    img.onerror = () => { img.src = FALLBACK_IMG; img.onerror = null; };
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
    project.technologies.forEach(t => {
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
  // Tilt only for precise pointers; touch/stylus taps would stick mid-tilt.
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
    if (frame) { cancelAnimationFrame(frame); frame = null; }
    card.classList.remove("tilting");
    card.classList.add("tilt-reset");
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
    setTimeout(() => card.classList.remove("tilt-reset"), 450);
  });
}

function scrollToSection(e) {
const href = this.getAttribute("href");
if (!href || !href.startsWith("#")) return; // never intercept downloads/external links
e.preventDefault();
const target = document.querySelector(this.getAttribute("href"));
target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleMobileMenu() {
if (!elements.mainNav || !elements.mobileMenuToggle) return;

const isActive = elements.mainNav.classList.toggle("active");
elements.mobileMenuToggle.setAttribute("aria-expanded", isActive);
}

function closeMobileMenu() {
if (window.innerWidth <= MOBILE_BREAKPOINT && elements.mainNav?.classList.contains("active")) {
elements.mainNav.classList.remove("active");
elements.mobileMenuToggle?.setAttribute("aria-expanded", "false");
}
}

function handleDocumentClick(e) {
if (!elements.mainNav?.contains(e.target) && !elements.mobileMenuToggle?.contains(e.target)) {
closeMobileMenu();
}
}

function handleScroll() {
const scrollY = window.scrollY;
if (elements.backTop) {
const show = scrollY > 400;
elements.backTop.classList.toggle("visible", show);
}

if (elements.header) {
elements.header.classList.toggle("scrolled", scrollY > 50);
}

updateTimelineProgress();
updateSectionFades();
}

// Linked section crossfade, scrubbed by scroll position: as the boundary
// between two sections rises through the viewport (78% -> 22% of viewport
// height), the outgoing section fades/translates out while the incoming
// one fades/translates in, with complementary opacity. The first section
// (#home) has no entry boundary: it starts fully visible, fades out as
// About enters, and fades back in only when scrolling back up to it.
// Geometry uses offsetTop/offsetHeight so the applied transform can't
// feed back into the measurement.
function updateSectionFades() {
  if (prefersReducedMotion) return;
  const vh = window.innerHeight;
  const scrollY = window.scrollY;
  const sections = [...elements.fadeSections];
  if (!sections.length) return;

  // t[i] = crossfade progress at the boundary below section i (0 = boundary
  // at 78% vh, 1 = boundary at 22% vh).
  const t = sections.slice(0, -1).map((s) => {
    const boundaryY = s.offsetTop + s.offsetHeight - scrollY;
    return Math.min(1, Math.max(0, (vh * 0.78 - boundaryY) / (vh * 0.56)));
  });

  sections.forEach((s, i) => {
    const enterF = i === 0 ? 1 : t[i - 1];
    const exitF = i === sections.length - 1 ? 1 : 1 - t[i];
    const f = Math.min(enterF, exitF);
    s.style.opacity = (0.05 + 0.95 * f).toFixed(3);
    // Entering sections rise from below; leaving sections drift up and out.
    const dy = (1 - enterF) * 44 - (1 - exitF) * 44;
    s.style.transform = `translateY(${dy.toFixed(1)}px)`;
  });
}

function updateTimelineProgress() {
const tl = elements.timeline;
const bar = elements.timelineProgress;
if (!tl || !bar) return;
if (prefersReducedMotion) { bar.style.transform = "scaleY(1)"; return; }
const rect = tl.getBoundingClientRect();
if (!rect.height) return;
const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height));
bar.style.transform = `scaleY(${progress})`;
}

async function handleFormSubmit(e) {
e.preventDefault();
if (!elements.contactForm) return;

const inputs = elements.contactForm.querySelectorAll("input[required], textarea[required]");
let hasError = false;

inputs.forEach(input => {
  input.classList.remove("error");
  void input.offsetWidth;
  if (!input.value.trim()) {
    input.classList.add("error");
    hasError = true;
    input.addEventListener("animationend", () => input.classList.remove("error"), { once: true });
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
headers: { "Accept": "application/json" }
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
errorEl.style.cssText = "color:#ff4444;font-size:0.85rem;margin-top:-8px;text-align:center;";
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

// Reveal variants: travel + blur-to-sharp on an expo-out curve, played once.
// Blur is cleared when the WAAPI effect is cancelled on finish so the GPU
// cost lasts only as long as the motion.
const REVEAL_VARIANTS = {
  hero:  { duration: 1150, opacity: [0, 1], transform: ["translateY(48px) scale(0.985)", "translateY(0) scale(1)"], filter: ["blur(12px)", "blur(0px)"] },
  title: { duration: 850,  opacity: [0, 1], transform: ["translateY(24px)", "translateY(0)"], filter: ["blur(8px)", "blur(0px)"] },
  rise:  { duration: 950,  opacity: [0, 1], transform: ["translateY(36px)", "translateY(0)"], filter: ["blur(10px)", "blur(0px)"] },
  card:  { duration: 1050, opacity: [0, 1], transform: ["translateY(44px) scale(0.965)", "translateY(0) scale(1)"], filter: ["blur(8px)", "blur(0px)"] },
  item:  { duration: 900,  opacity: [0, 1], transform: ["translate(-28px, 20px)", "translate(0, 0)"], filter: ["blur(6px)", "blur(0px)"] },
  media: { duration: 1150, opacity: [0, 1], transform: ["translateY(24px) scale(1.02)", "translateY(0) scale(1)"], filter: ["blur(10px)", "blur(0px)"], clipPath: ["inset(10% 10% 10% 10% round 20px)", "inset(0% 0% 0% 0% round 20px)"] }
};

const pendingReveals = new Set();
const claimedReveals = new Set();
let sweepTimer = null;

function settleReveal(el) {
  pendingReveals.delete(el);
  claimedReveals.add(el);
  el.classList.add("is-in");
}

// Elements skipped by an instant jump (anchor nav, restored scroll) settle
// instantly instead of staying hidden above the viewport. Elements actually
// in view but missed by the shrunken observer root (the footer line at max
// scroll can never enter a root shrunk from the bottom) still play.
function sweepPassedReveals() {
  const vh = window.innerHeight;
  const nearPageBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 40;
  pendingReveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) settleReveal(el);
    // Play only once the element reaches the same trigger zone as the
    // observer (62% line), or anywhere in view at the very page bottom
    // (footer line can never reach the trigger zone at max scroll).
    else if (rect.bottom > 0 && (rect.top < vh * 0.62 || nearPageBottom)) playReveal(el, 0);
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
  if (prefersReducedMotion || !el.animate) { settleReveal(el); return; }

  const variant = REVEAL_VARIANTS[el.dataset.reveal] || REVEAL_VARIANTS.rise;
  const { duration, ...frames } = variant;
  const timing = { duration, delay, easing: REVEAL_EASING, fill: "backwards" };

  let anim;
  try {
    anim = el.animate(frames, timing);
  } catch {
    // Some engines reject filter/clip-path keyframes — retry with the
    // essential opacity/transform frames instead of settling instantly.
    try {
      anim = el.animate({ opacity: frames.opacity, transform: frames.transform }, timing);
    } catch {
      settleReveal(el);
      return;
    }
  }

  if (el.dataset.reveal === "media") {
    try {
      const img = el.querySelector("img");
      const imgAnim = img?.animate(
        { transform: ["scale(1.12)", "scale(1)"] },
        { duration: duration + 150, delay, easing: REVEAL_EASING, fill: "backwards" }
      );
      imgAnim?.finished.then(() => imgAnim.cancel()).catch(() => {});
    } catch { /* decorative only — never block the main reveal */ }
  }

  // Safety: if the finished promise never resolves (hidden tab, engine
  // quirks), settle anyway rather than leaving the element invisible.
  const killer = setTimeout(() => {
    settleReveal(el);
    try { anim.cancel(); } catch { /* already finished */ }
  }, duration + delay + 600);

  anim.finished
    .then(() => { clearTimeout(killer); settleReveal(el); anim.cancel(); })
    .catch(() => { clearTimeout(killer); settleReveal(el); });
}

function setupAnimations() {
  // Re-query: project cards are rendered before this runs.
  const revealEls = [...document.querySelectorAll("[data-reveal]")];
  revealEls.forEach((el) => pendingReveals.add(el));

  if (prefersReducedMotion || !("IntersectionObserver" in window) || !Element.prototype.animate) {
    revealEls.forEach(settleReveal);
  } else {
    const order = new Map(revealEls.map((el, i) => [el, i]));

    // Per-element observer: each element animates as IT enters (last round's
    // per-section 6% trigger fired long before lower cards were on screen).
    // Trigger zone is the 62% viewport line, so the animation plays while
    // the element is comfortably in view — not at the bottom edge.
    // Stagger is relative to the batch entering together, sorted in DOM
    // order, so a lone card animates immediately with no artificial delay.
    const observer = new IntersectionObserver((entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => order.get(a.target) - order.get(b.target));

      entering.forEach((entry, i) => {
        playReveal(entry.target, Math.min(i * 70, 350));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -38% 0px" });

    revealEls.forEach((el) => observer.observe(el));
    setTimeout(sweepPassedReveals, 400);
    window.addEventListener("scrollend", sweepPassedReveals, { passive: true });
  }

  setupScrollspy();
}

function setupScrollspy() {
  const links = new Map(
    [...elements.navLinks].map((a) => [a.getAttribute("href")?.slice(1), a])
  );
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link, id) => {
        const active = id === entry.target.id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  elements.sections.forEach((s) => spy.observe(s));
}

const debounce = (fn, ms) => {
let id;
return (...a) => (clearTimeout(id), id = setTimeout(fn, ms, ...a));
};

function updateEdmontonTime() {
const el = document.getElementById("edmontonTime");
if (!el) return;
try {
const now = new Date().toLocaleString("en-CA", { timeZone: "America/Edmonton", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
el.textContent = now + " — Edmonton, AB";
} catch (err) {
el.textContent = "Edmonton, AB";
}
}

document.addEventListener("DOMContentLoaded", () => {
document.documentElement.classList.add("js");
if (elements.year) elements.year.textContent = new Date().getFullYear();
updateEdmontonTime();
setInterval(updateEdmontonTime, 60000);

renderProjects();
setupAnimations();

elements.mobileMenuToggle?.addEventListener("click", toggleMobileMenu);
elements.navLinks.forEach(link => link.addEventListener("click", (e) => {
scrollToSection.call(link, e);
closeMobileMenu();
}));
document.addEventListener("click", handleDocumentClick);

elements.contactForm?.addEventListener("submit", handleFormSubmit);

elements.closeModalBtn?.addEventListener("click", hideModal);
elements.thankYouModal?.addEventListener("click", e => e.target === elements.thankYouModal && hideModal());
document.addEventListener("keydown", e => e.key === "Escape" && hideModal());

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    scheduleSweep();
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => { handleScroll(); scrollTicking = false; });
    }
  }, { passive: true });
  handleScroll();
elements.backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

window.addEventListener("resize", debounce(() => {
if (window.innerWidth > MOBILE_BREAKPOINT) {
elements.mainNav?.classList.remove("active");
}
handleScroll();
}, 150));
});
