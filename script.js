(() => {
  const MOBILE_BREAKPOINT = 780;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const header = $("#siteHeader");
  const nav = $("#mainNav");
  const navToggle = $("#mobileMenuToggle");
  const backTop = $("#backTop");
  const modal = $("#thankYouModal");
  const closeModalBtn = $("#closeModal");
  const form = $("#contactForm");
  const projectList = $("#projectList");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- scroll reveals (one-shot; skipped entirely when reduced motion) ---------- */
  let revealObserver = null;
  function observeReveals(root = document) {
    if (!revealObserver) return;
    $$(".reveal-target:not(.revealed)", root).forEach((el) => revealObserver.observe(el));
  }

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    [
      ".section-head",
      ".log-entry",
      ".skill-group",
      ".homelab-intro",
      ".lab-list li",
      ".credentials-list li",
      ".contact-info",
      ".contact-form",
    ].forEach((sel) => $$(sel).forEach((el) => el.classList.add("reveal-target")));
    observeReveals();
  }

  /* ---------- year and Edmonton clock ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const clockEl = $("#edmontonTime");
  const clockFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Edmonton",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  function updateClock() {
    if (!clockEl) return;
    try {
      const parts = clockFormat.formatToParts(new Date());
      const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
      const ap = get("dayPeriod").toLowerCase().replace(/\./g, "");
      const period = ap.length >= 2 ? `${ap[0]}.${ap[1]}.` : "";
      clockEl.textContent = `${get("weekday")} ${get("hour")}:${get("minute")} ${period}`;
    } catch {
      clockEl.textContent = "MST";
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  /* ---------- projects ---------- */
  // projects.json is data, not code: only https links render, bad entries are skipped.
  function httpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function normalizeProject(project) {
    if (!project || typeof project !== "object") return null;
    const link = httpsUrl(project.link);
    const title = typeof project.title === "string" ? project.title.trim() : "";
    const description = typeof project.description === "string" ? project.description.trim() : "";
    if (!link || !title || !description) return null;
    const shot =
      typeof project.shot === "string" && /^assets\/[^:\s]+$/.test(project.shot) ? project.shot : null;
    return {
      ...project,
      title,
      description,
      link,
      shot,
      technologies: Array.isArray(project.technologies)
        ? project.technologies.filter((t) => typeof t === "string" && t.trim())
        : [],
    };
  }

  async function fetchWithTimeout(url, opts = {}, ms = 10000) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), ms);
    try {
      return await fetch(url, { ...opts, signal: controller.signal });
    } finally {
      window.clearTimeout(timer);
    }
  }

  function plateFor({ name, desc, facts = [] }) {
    const plate = document.createElement("div");
    plate.className = "project-plate";

    const heading = document.createElement("p");
    heading.className = "plate-name";
    heading.textContent = name;

    const description = document.createElement("p");
    description.className = "plate-desc";
    description.textContent = desc;

    plate.append(heading, description);

    if (facts.length) {
      const list = document.createElement("dl");
      list.className = "plate-facts";
      facts.forEach(({ label, value }) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        row.append(dt, dd);
        list.append(row);
      });
      plate.append(list);
    }
    return plate;
  }

  function renderFeature(project) {
    const card = document.createElement("a");
    card.className = "project-card project-feature reveal-target";
    card.href = project.link;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const copy = document.createElement("div");
    copy.className = "feature-copy";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const stack = document.createElement("p");
    stack.className = "project-stack";
    stack.textContent = project.technologies.join(" · ");

    const link = document.createElement("span");
    link.className = "feature-link";
    const shortTitle = project.title.split(/\s*[:–]\s*/)[0];
    link.textContent = `View ${shortTitle} on GitHub`;

    copy.append(title, desc, stack, link);

    const spec = document.createElement("div");
    spec.className = "feature-spec";

    const plate = project.plate || { name: project.title, desc: project.description };
    const name = document.createElement("p");
    name.className = "spec-name";
    name.textContent = plate.name;

    const plateDesc = document.createElement("p");
    plateDesc.className = "spec-desc";
    plateDesc.textContent = plate.desc;

    spec.append(name, plateDesc);

    if (plate.facts?.length) {
      const facts = document.createElement("dl");
      facts.className = "spec-facts";
      plate.facts.forEach(({ label, value }) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        row.append(dt, dd);
        facts.append(row);
      });
      spec.append(facts);
    }

    card.append(copy, spec);
    return card;
  }

  function renderProject(project, spanClass) {
    const card = document.createElement("a");
    card.className = `project-card ${spanClass} reveal-target`;
    card.href = project.link;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const media = document.createElement("div");
    media.className = "project-media";

    if (project.shot) {
      const img = document.createElement("img");
      img.addEventListener("error", () => {
        media.replaceChildren(plateFor({ name: project.title, desc: project.description }));
      });
      img.src = project.shot;
      img.alt = project.alt || project.title;
      img.width = 1200;
      img.height = 750;
      img.loading = "lazy";
      img.decoding = "async";
      media.append(img);
    } else {
      const plate = project.plate || { name: project.title, desc: project.description };
      media.append(plateFor(plate));
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const stack = document.createElement("p");
    stack.className = "project-stack";
    stack.textContent = project.technologies.join(" · ");

    body.append(title, desc, stack);
    card.append(media, body);
    return card;
  }

  async function loadProjects() {
    if (!projectList) return;
    try {
      const res = await fetchWithTimeout("projects.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json();
      if (!Array.isArray(raw)) throw new Error("projects.json is not a list");
      const projects = raw.map(normalizeProject).filter(Boolean);
      if (!projects.length) throw new Error("No valid projects");

      const fragment = document.createDocumentFragment();
      const spans = ["span-7", "span-5", "span-4", "span-4", "span-4", "span-4", "span-4", "span-4"];
      let index = 0;

      projects.forEach((project) => {
        try {
          if (project.featured) {
            fragment.append(renderFeature(project));
          } else {
            fragment.append(renderProject(project, spans[index % spans.length]));
            index += 1;
          }
        } catch (err) {
          console.error("Project render skipped:", project.title, err);
        }
      });
      projectList.replaceChildren(fragment);
      observeReveals(projectList);
    } catch (err) {
      console.error("Project load failed:", err);
      const note = document.createElement("p");
      note.className = "section-note";
      note.textContent = "Projects couldn't load. See github.com/enricjake.";
      projectList.replaceChildren(note);
    }
  }

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  navToggle?.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  $$("#mainNav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  document.addEventListener("click", (e) => {
    if (!nav?.classList.contains("open")) return;
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav?.classList.contains("open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT) setMenu(false);
  });

  /* ---------- scroll state: header rule, active link ---------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header?.classList.toggle("scrolled", window.scrollY > 8);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    $(".logo")?.focus({ preventScroll: true });
  });

  const navLinks = new Map(
    $$("#mainNav a").map((a) => [a.getAttribute("href")?.slice(1), a])
  );
  if ("IntersectionObserver" in window && navLinks.size) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link, id) => {
            const active = id === entry.target.id;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    $$("section[id]").forEach((section) => spy.observe(section));
  }

  /* ---------- contact form ---------- */
  const FORM_ENDPOINT = form?.action;
  if (form) form.noValidate = true;

  function setFieldError(field, message) {
    const errorEl = document.getElementById(`${field.id}Error`);
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }
  }

  const validators = {
    name: (value) => (value.trim() ? "" : "Enter your name"),
    email: (value) => {
      if (!value.trim()) return "Enter your email";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Check the email address";
    },
    message: (value) => (value.trim() ? "" : "Write a short message"),
  };

  $$("#contactForm input, #contactForm textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") setFieldError(field, "");
    });
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formError = $("#formError");
    formError.hidden = true;

    let firstInvalid = null;
    for (const [id, validate] of Object.entries(validators)) {
      const field = document.getElementById(id);
      if (!field) continue;
      const message = validate(field.value);
      setFieldError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const button = $('button[type="submit"]', form);
    const label = button.textContent;
    button.disabled = true;
    button.textContent = "Sending…";

    try {
      const res = await fetchWithTimeout(
        FORM_ENDPOINT,
        {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        },
        15000,
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      openModal(button);
    } catch (err) {
      console.error("Form submission failed:", err);
      formError.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });

  /* ---------- modal ---------- */
  let lastFocus = null;
  let lockedScrollY = 0;

  function focusables() {
    return $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", modal).filter(
      (el) => !el.disabled && el.offsetParent !== null
    );
  }

  function onModalKeydown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== "Tab") return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openModal(trigger) {
    lastFocus = trigger || document.activeElement;
    lockedScrollY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    modal.hidden = false;
    document.addEventListener("keydown", onModalKeydown);
    closeModalBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.documentElement.style.overflow = "";
    document.removeEventListener("keydown", onModalKeydown);
    window.scrollTo({ top: lockedScrollY, behavior: reduceMotion.matches ? "auto" : "instant" });
    lastFocus?.focus({ preventScroll: true });
  }

  closeModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  loadProjects();
})();
