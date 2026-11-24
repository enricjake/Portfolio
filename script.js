const MOBILE_BREAKPOINT = 768;

const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200">' +
  '<rect width="400" height="200" fill="#1a1a1a"/>' +
  '<text x="50%" y="50%" fill="#888888" font-family="sans-serif" font-size="20" ' +
  'text-anchor="middle" dominant-baseline="middle">Preview</text></svg>'
);

const projects = [
{
title: "WinSet – Windows Toolkit",
description: "One-click Windows tuning presets for gamers & devs.",
link: "https://github.com/enricjake/WinSet",
technologies: ["Python", "Tkinter", "pywin32"],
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
sections: document.querySelectorAll("section:not(.hero)"),
footer: document.querySelector("footer"),
social: document.querySelector(".social")
};

function renderProjects() {
  if (!elements.projectList) return;

  elements.projectList.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("a");
    card.className = "project-card" + (project.featured ? " featured" : "");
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
let ticking = false;
let lastX = 0;
let lastY = 0;

card.addEventListener("mousemove", (e) => {
lastX = e.clientX;
lastY = e.clientY;
if (!ticking) {
ticking = true;
card.classList.remove("tilt-reset");
requestAnimationFrame(() => {
const rect = card.getBoundingClientRect();
const x = lastX - rect.left;
const y = lastY - rect.top;
const centerX = rect.width / 2;
const centerY = rect.height / 2;
const rotateX = ((y - centerY) / centerY) * -8;
const rotateY = ((x - centerX) / centerX) * 8;
card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
ticking = false;
});
}
});

card.addEventListener("mouseleave", () => {
card.classList.add("tilt-reset");
card.style.transform = "";
});
}

function scrollToSection(e) {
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

let heroHidden = false;

function handleScroll() {
const scrollY = window.scrollY;
if (elements.backTop) {
const show = scrollY > 400;
elements.backTop.classList.toggle("visible", show);
}

if (elements.header) {
elements.header.classList.toggle("scrolled", scrollY > 50);
}

const hero = document.getElementById("home");
if (hero) {
const hide = scrollY > 120;
if (hide !== heroHidden) {
heroHidden = hide;
hero.classList.toggle("hero-hidden", hide);
}
}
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

function getPreviousSectionId(currentId) {
  const order = ["about", "work", "contact"];
  const idx = order.indexOf(currentId);
  if (idx <= 0) return null;
  const prev = order[idx - 1];
  return prev;
}

function isPreviousOut(currentId) {
  const prevId = getPreviousSectionId(currentId);
  if (!prevId) return true;
  const prevEl = document.getElementById(prevId);
  if (!prevEl) return true;
  // Consider the previous section cleared once it has been faded out or its
  // bottom edge has scrolled up past the top quarter of the viewport. Using
  // geometry (instead of its .visible class) avoids a deadlock where the
  // previous section stays visible and permanently blocks the next one.
  const rect = prevEl.getBoundingClientRect();
  return prevEl.classList.contains("fade-out") || rect.bottom <= window.innerHeight * 0.25;
}

const visibleSet = new Set();

// Continuous sequential reveal check (handles when previous scrolls out
// while current is already in view — IntersectionObserver won't refire)
function refreshSequentialVisibility() {
  const order = ["about", "work", "contact"];
  order.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prevHidden = isPreviousOut(id);
    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight + 100 && rect.bottom > -200;
    if (!prevHidden) {
      if (visibleSet.has(el)) {
        visibleSet.delete(el);
        el.classList.remove("visible");
        el.classList.add("fade-out");
      }
      if (id === "work") {
        el.querySelectorAll(".project-card").forEach(card => {
          card.classList.remove("revealed");
          card.style.transitionDelay = "0s";
        });
      }
    } else {
      if (inViewport && !visibleSet.has(el)) {
        visibleSet.add(el);
        el.classList.add("visible");
        el.classList.remove("fade-out");
        if (id === "work") {
          el.querySelectorAll(".project-card").forEach((card, i) => {
            card.style.transitionDelay = `${i * 0.08}s`;
            card.classList.add("revealed");
          });
        }
      }
    }
  });
}

function setupAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      const wasVisible = visibleSet.has(el);
      const isNowVisible = entry.isIntersecting;

      if (isNowVisible === wasVisible) return;

      if (isNowVisible) {
        // Sequential reveal: only reveal if previous section is out of view
        const prevHidden = isPreviousOut(el.id);
        if (!prevHidden) {
          visibleSet.delete(el);
          el.classList.remove("visible");
          el.classList.add("fade-out");
          return;
        }
        visibleSet.add(el);
        el.classList.add("visible");
        el.classList.remove("fade-out");

        if (el.id === "work") {
          el.querySelectorAll(".project-card").forEach((card, i) => {
            card.style.transitionDelay = `${i * 0.08}s`;
            card.classList.add("revealed");
          });
        }
      } else {
        visibleSet.delete(el);
        el.classList.remove("visible");
        el.classList.add("fade-out");

        if (el.id === "work") {
          el.querySelectorAll(".project-card").forEach(card => {
            card.classList.remove("revealed");
            card.style.transitionDelay = "0s";
          });
        }
        refreshSequentialVisibility();
      }
    });
  }, { threshold: 0.05, rootMargin: "-40px 0px" });

  // Main observer for most sections
  elements.sections.forEach(s => {
    if (s.id === "contact") return; // contact handled separately
    observer.observe(s);
  });

  // Contact section: only reveals after work scrolls out of view
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      const wasVisible = visibleSet.has(el);
      const isNowVisible = entry.isIntersecting;
      if (isNowVisible === wasVisible) return;
      if (isNowVisible) {
        const prevHidden = isPreviousOut(el.id);
        if (!prevHidden) {
          visibleSet.delete(el);
          el.classList.remove("visible");
          el.classList.add("fade-out");
          return;
        }
        visibleSet.add(el);
        el.classList.add("visible");
        el.classList.remove("fade-out");
      } else {
        visibleSet.delete(el);
        el.classList.remove("visible");
        el.classList.add("fade-out");
      }
    });
  }, { threshold: 0.45, rootMargin: "-80px 0px" });

  const contactEl = document.getElementById("contact");
  if (contactEl) contactObserver.observe(contactEl);
  elements.footer && observer.observe(elements.footer);
  elements.social && observer.observe(elements.social);

  requestAnimationFrame(() => {
    refreshSequentialVisibility();
    if (elements.footer) {
      const rect = elements.footer.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) elements.footer.classList.add("visible");
    }
    if (elements.social) {
      const rect = elements.social.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) elements.social.classList.add("visible");
    }
  });
}

const debounce = (fn, ms) => {
let id;
return (...a) => (clearTimeout(id), id = setTimeout(fn, ms, ...a));
};

document.addEventListener("DOMContentLoaded", () => {
document.documentElement.classList.add("js");
if (elements.year) elements.year.textContent = new Date().getFullYear();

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
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => { handleScroll(); refreshSequentialVisibility(); scrollTicking = false; });
    }
  });
elements.backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

window.addEventListener("resize", debounce(() => {
if (window.innerWidth > MOBILE_BREAKPOINT) {
elements.mainNav?.classList.remove("active");
}
}, 150));
});
