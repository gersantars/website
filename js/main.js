/* =========================================================
   Lógica de la web. Normalmente no necesitas editar este
   archivo: los textos están en js/content.js
   ========================================================= */

const UI = {
  en: {
    about: "ABOUT", projects: "PROJECTS", archive: "ARCHIVE",
    bio: "Bio", cv: "CV", contact: "Contact", statement: "Statement",
    year: "Year", title: "Title", keywords: "Keywords", type: "Type",
    all: "All", individual: "Individual", collective: "Collective", mediation: "Mediation",
    publication: "Publication", diagram: "Diagram", notes: "Notes",
    open: "Open →", empty: "Coming soon.",
    medium: "Medium", place: "Place", team: "With", note: "Note",
    exhibited: "Exhibited", photo: "Photography", links: "Links",
    downloadCv: "Download CV (PDF) ↓", close: "Close"
  },
  es: {
    about: "SOBRE MÍ", projects: "PROYECTOS", archive: "ARCHIVO",
    bio: "Bio", cv: "CV", contact: "Contacto", statement: "Statement",
    year: "Año", title: "Título", keywords: "Palabras clave", type: "Tipo",
    all: "Todo", individual: "Individual", collective: "Colectivo", mediation: "Mediación",
    publication: "Publicación", diagram: "Diagrama", notes: "Notas",
    open: "Abrir →", empty: "Próximamente.",
    medium: "Medio", place: "Lugar", team: "Con", note: "Nota",
    exhibited: "Exhibido en", photo: "Fotografía", links: "Enlaces",
    downloadCv: "Descargar CV (PDF) ↓", close: "Cerrar"
  }
};

const PROJECT_CATS = ["individual", "collective", "mediation"];
const ARCHIVE_TYPES = ["publication", "diagram"];

let lang = "en";
const state = { projectFilter: "all", archiveFilter: "all", openProject: null, openArchive: null };

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const t = key => UI[lang][key] || key;
const tx = v => (v == null ? "" : typeof v === "string" ? v : v[lang] || v.en || "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const paras = arr => (arr || []).map(p => `<p>${esc(p)}</p>`).join("");

/* ---------- language ---------- */
function detectLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") return saved;
  } catch (e) {}
  return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
}

function setLang(l) {
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  document.documentElement.lang = l;
  $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  renderAll();
}

/* ---------- render ---------- */
function renderAll() {
  $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
  renderNews();
  renderAbout();
  renderProjects();
  renderArchive();
}

function renderNews() {
  const news = SITE.news || [];
  const box = $("#news");
  box.hidden = news.length === 0;
  document.body.classList.toggle("has-news", news.length > 0);
  if (!news.length) return;
  const line = news.map(n => `<span>✦ ${esc(tx(n))}</span>`).join("");
  // repetido dos veces para que la animación sea continua
  $("#news-track").innerHTML = `<div>${line}</div><div aria-hidden="true">${line}</div>`;
}

function renderAbout() {
  const cv0 = SITE.cover || {};
  const cvid = $("#cover-video"), cimg = $("#cover-image");
  $("#about-cover").classList.toggle("fill", !!cv0.fill);
  $("#about-cover").style.setProperty("--cover-dim", cv0.dim != null ? cv0.dim : 0.45);
  const cov = $("#cover-overlay");
  cov.hidden = !cv0.overlay;
  if (cv0.overlay && cov.getAttribute("src") !== cv0.overlay) cov.src = cv0.overlay;
  if (cv0.video) {
    if (cvid.getAttribute("src") !== cv0.video) { cvid.src = cv0.video; cvid.poster = cv0.poster || ""; }
    cvid.setAttribute("aria-label", tx(cv0.alt));
    cvid.hidden = false; cimg.hidden = true;
  } else {
    cimg.src = cv0.image || ""; cimg.alt = tx(cv0.alt);
    cimg.hidden = !cv0.image; cvid.hidden = true;
  }
  $("#cover-name").innerHTML = `${esc(SITE.name)} <span>${esc(tx(SITE.place))}</span>`;
  $("#cover-note").innerHTML = tx(cv0.caption)
    ? (cv0.link ? `<a href="${esc(cv0.link)}">${esc(tx(cv0.caption))}</a>` : esc(tx(cv0.caption)))
    : "";
  $("#bar-name").textContent = SITE.name;
  $("#site-name").textContent = SITE.name;
  $("#site-place").textContent = tx(SITE.place);
  $("#bio-text").innerHTML = paras(SITE.bio[lang] || SITE.bio.en);
  $("#statement-text").innerHTML = paras(SITE.statement[lang] || SITE.statement.en);

  // CV
  const sections = (SITE.cv || []).filter(s => s.items && s.items.length);
  let cv = sections.map(s => `
    <div class="cv-section">
      <h3 class="about-label">${esc(tx(s.title))}</h3>
      <ul class="cv-items">
        ${s.items.map(i => `<li><span class="cv-year">${esc(i.year || "")}</span><span>${esc(tx(i))}</span></li>`).join("")}
      </ul>
    </div>`).join("");
  if (SITE.cvPdf) cv += `<p><a class="pill-link" href="${esc(SITE.cvPdf)}" download>${t("downloadCv")}</a></p>`;
  $("#cv-list").innerHTML = cv;

  // Contact
  const c = SITE.contact || {};
  const links = [];
  if (tx(c.location)) links.push(`<span>${esc(tx(c.location))}</span>`);
  if (c.email) links.push(`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);
  if (c.instagram) links.push(`<a href="https://instagram.com/${esc(c.instagram)}" target="_blank" rel="noopener">Instagram — @${esc(c.instagram)}</a>`);
  (c.other || []).forEach(o => links.push(`<a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.label)}</a>`));
  $("#contact-list").innerHTML = links.length
    ? `<ul class="contact-items">${links.map(l => `<li>${l}</li>`).join("")}</ul>`
    : `<p>${t("empty")}</p>`;
}

function renderFilter(box, sub, cats, current, onPick, counts) {
  const shown = ["all", ...cats];
  box.innerHTML = shown.map(c => `<button data-filter="${c}" class="${c === current ? "active" : ""}">${t(c)}</button>`).join("");
  $$("button", box).forEach(b => b.addEventListener("click", () => onPick(b.dataset.filter)));
  // subtítulo de la barra: también clicable
  sub.innerHTML = shown.map(c => `<a href="#" data-filter="${c}" class="${c === current ? "current" : ""}">${t(c)}</a>`).join("");
  $$("a", sub).forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    onPick(a.dataset.filter);
  }));
}

function countBy(list, key) {
  return list.reduce((acc, x) => ((acc[x[key]] = (acc[x[key]] || 0) + 1), acc), {});
}

function mediaHtml(images, videos, fallbackTitle) {
  const v = (videos || []).map(x => {
    const src = embedUrl(x.url);
    return src ? `<figure class="video"><div class="video-frame"><iframe src="${esc(src)}" title="${esc(tx(x.title) || fallbackTitle)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture; xr-spatial-tracking" allowfullscreen></iframe></div>${tx(x.title) ? `<figcaption>${esc(tx(x.title))}</figcaption>` : ""}</figure>` : "";
  }).join("");
  const i = (images || []).map(im => `<figure><img src="${esc(im.src)}" alt="${esc(tx(im.alt))}" loading="lazy">${tx(im.caption) ? `<figcaption>${esc(tx(im.caption))}</figcaption>` : ""}</figure>`).join("");
  return v + i;
}

function paragraphs(text) {
  return text ? text.split(/\n\s*\n/).map(s => `<p>${esc(s)}</p>`).join("") : "";
}

function projectHtml(p) {
  const credits = Object.entries(p.credits || {})
    .filter(([, v]) => tx(v))
    .map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${esc(tx(v))}</dd></div>`).join("");
  const links = (p.links || []).map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(tx(l.label))} ↗</a></li>`).join("");
  const side = credits + (links ? `<div><dt>${t("links")}</dt><dd><ul class="links">${links}</ul></dd></div>` : "");
  const pieces = p.pieces || [];
  const num = n => String(n + 1).padStart(2, "0");

  const intro = `
    <section class="pj-block">
      <aside class="pj-side">
        <p class="pj-label">${esc(p.year)} · ${t(p.category)}</p>
        ${side ? `<dl class="credits">${side}</dl>` : ""}
      </aside>
      <div class="pj-main">
        <div class="pj-text">${paragraphs(tx(p.long) || tx(p.short))}</div>
        ${pieces.length > 1 ? `<ol class="pj-index">${pieces.map((pc, n) => `<li><button data-piece="${esc(p.id)}-${n}"><span>${num(n)}</span> ${esc(tx(pc.title))}</button></li>`).join("")}</ol>` : ""}
        <div class="pj-media">${mediaHtml(p.images, p.videos, tx(p.title))}</div>
      </div>
    </section>`;

  const blocks = pieces.map((pc, n) => `
    <section class="pj-block pj-piece" id="piece-${esc(p.id)}-${n}">
      <aside class="pj-side">
        <p class="pj-label">${num(n)}</p>
        <h4 class="pj-piece-title">${esc(tx(pc.title))}</h4>
        <p class="pj-meta">${[pc.year, tx(pc.medium)].filter(Boolean).map(esc).join(" · ")}</p>
        ${tx(pc.text) ? `<div class="pj-piece-text">${paragraphs(tx(pc.text))}</div>` : ""}
      </aside>
      <div class="pj-main"><div class="pj-media">${mediaHtml(pc.images, pc.videos, tx(pc.title))}</div></div>
    </section>`).join("");

  return `<div class="project">${intro}${blocks}<button class="pj-close" data-close-project>${t("close")} ↑</button></div>`;
}

function thumbOf(p) {
  if (p.thumb) return p.thumb;
  const first = (p.images || [])[0] || ((p.pieces || []).flatMap(x => x.images || [])[0]);
  return first ? first.src : "";
}

function renderProjects() {
  const list = SITE.projects || [];
  renderFilter($("#projects-filter"), $("#projects-sub"), PROJECT_CATS, state.projectFilter, f => {
    state.projectFilter = f; state.openProject = null; renderProjects(); goTo("projects");
  }, countBy(list, "category"));

  const visible = list.filter(p => state.projectFilter === "all" || p.category === state.projectFilter);
  $("#projects-list").innerHTML = visible.length ? visible.map(p => {
    const open = state.openProject === p.id;
    return `
    <article class="entry project-entry ${open ? "open" : ""}" data-id="${esc(p.id)}">
      <button class="table-row has-thumb" aria-expanded="${open}">
        <span class="col-thumb">${thumbOf(p) ? `<img src="${esc(thumbOf(p))}" alt="" loading="lazy">` : ""}</span>
        <span class="col-year">${esc(p.year)}</span>
        <span class="col-title">${esc(tx(p.title))}</span>
        <span class="col-meta">+ ${esc(tx(p.keywords))}</span>
      </button>
      <div class="entry-details"><div>${open ? projectHtml(p) : ""}</div></div>
    </article>`;
  }).join("") : `<p class="empty">${t("empty")}</p>`;
  $("#projects-list").classList.toggle("has-open", !!state.openProject);

  $$("#projects-list .entry > .table-row").forEach(row => row.addEventListener("click", () => {
    const id = row.parentElement.dataset.id;
    if (state.openProject === id) closeProject();
    else history.replaceState(null, "", "#p/" + id), openProject(id);
  }));
  $$("#projects-list [data-close-project]").forEach(b => b.addEventListener("click", closeProject));
  $$("#projects-list [data-piece]").forEach(b => b.addEventListener("click", () => {
    const el = document.getElementById("piece-" + b.dataset.piece);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

function scrollToProject(id, smooth = true) {
  const el = $(`#projects-list .entry[data-id="${CSS.escape(id)}"]`);
  const box = $("#projects .item-content");
  if (!el || !box) return;
  box.scrollTo({ top: el.offsetTop - 8, behavior: smooth ? "smooth" : "auto" });
}

function openProject(id) {
  if (!(SITE.projects || []).some(p => p.id === id)) return;
  const p = SITE.projects.find(x => x.id === id);
  if (state.projectFilter !== "all" && p.category !== state.projectFilter) state.projectFilter = "all";
  state.openProject = id;
  renderProjects();
  requestAnimationFrame(() => scrollToProject(id));
}

function closeProject() {
  const id = state.openProject;
  state.openProject = null;
  history.replaceState(null, "", "#projects");
  renderProjects();
  if (id) scrollToProject(id);
}

function renderArchive() {
  const list = SITE.archive || [];
  renderFilter($("#archive-filter"), $("#archive-sub"), ARCHIVE_TYPES, state.archiveFilter, f => {
    state.archiveFilter = f; state.openArchive = null; renderArchive(); goTo("archive");
  }, countBy(list, "type"));
  const visible = list.filter(a => state.archiveFilter === "all" || a.type === state.archiveFilter)
    .map((a, n) => [a, n]).sort((x, y) => (parseInt(y[0].year) || 0) - (parseInt(x[0].year) || 0) || x[1] - y[1]).map(x => x[0]);
  $("#archive-list").innerHTML = visible.length ? visible.map((a, i) => {
    const open = state.openArchive === i;
    return `
    <article class="entry ${open ? "open" : ""}" data-i="${i}">
      <button class="table-row" aria-expanded="${open}">
        <span class="col-year">${esc(a.year)}</span>
        <span class="col-title">${esc(tx(a.title))}</span>
        <span class="col-meta">${t(a.type)}</span>
      </button>
      <div class="entry-details">
        <div class="entry-grid ${a.image ? "" : "no-image"}">
          ${a.image ? `<div class="entry-image"><img src="${esc(a.image)}" alt="${esc(tx(a.title))}" loading="lazy"></div>` : ""}
          <div class="entry-text">
            <p>${esc(tx(a.text))}</p>
            ${a.link ? `<a class="see-more" href="${esc(a.link)}"${a.link.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>${t("open")}</a>` : ""}
            ${(a.links || []).length ? `<ul class="note-links">${a.links.map(l => `<li><a href="${esc(l.url)}"${String(l.url).startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>→ ${esc(tx(l.label))}</a></li>`).join("")}</ul>` : ""}
          </div>
        </div>
      </div>
    </article>`;
  }).join("") : `<p class="empty">${t("empty")}</p>`;

  $$("#archive-list .entry > .table-row").forEach(row => row.addEventListener("click", () => {
    const i = Number(row.parentElement.dataset.i);
    state.openArchive = state.openArchive === i ? null : i;
    $$("#archive-list .entry").forEach(e => {
      const isOpen = Number(e.dataset.i) === state.openArchive;
      e.classList.toggle("open", isOpen);
      $(".table-row", e).setAttribute("aria-expanded", isOpen);
    });
  }));
}

/* ---------- video ---------- */
// Convierte un enlace de Vimeo o YouTube en un reproductor
function embedUrl(url) {
  let m = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}`;
  m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
  // Sketchfab: visor 3D (enlace del modelo, ej. sketchfab.com/3d-models/nombre-<id>)
  m = String(url).match(/sketchfab\.com\/(?:3d-models\/[\w-]*?-|models\/)([0-9a-f]{32})/i);
  if (m) return `https://sketchfab.com/models/${m[1]}/embed?autostart=0&ui_theme=dark&dnt=1`;
  return "";
}
/* ---------- sections & routing ---------- */
function openSection(name) {
  $$(".item").forEach(it => it.classList.toggle("active", it.dataset.section === name));
}

function showPanel(name) {
  const about = $(".about");
  const cover = name === "cover" && ((SITE.cover || {}).video || (SITE.cover || {}).image);
  about.classList.toggle("reading", !cover);
  $("#about-cover").hidden = !cover;
  $(".about-scroll").hidden = !!cover;
  const vid = $("#cover-video");
  if (vid) { try { cover ? vid.play() : vid.pause(); } catch (e) {} }
  if (cover) name = "bio";
  $$(".about-panel").forEach(p => (p.hidden = p.dataset.panel !== name));
  $$(".about .item-sub a").forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + name));
  const sc = $(".about-scroll"); if (sc) sc.scrollTop = 0;
}

function goTo(name) {
  if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
  route();
}

function route() {
  const h = decodeURIComponent(location.hash.replace(/^#/, "")) || "about";
  if (h.startsWith("p/")) {
    openSection("projects");
    openProject(h.slice(2));
    return;
  }
  if (["bio", "cv", "contact", "about"].includes(h)) {
    openSection("about");
    showPanel(h === "about" ? "cover" : h);
  } else if (h === "projects" || h === "archive") {
    openSection(h);
  } else {
    openSection("about"); showPanel("cover");
  }
}

$$(".item-title").forEach(b => b.addEventListener("click", () => {
  const name = b.dataset.open;
  const item = b.closest(".item");
  // al hacer clic en la barra abierta, se cierra y se abre About (como portada)
  if (item.classList.contains("active") && name !== "about") return goTo("about");
  if (name === "projects") state.openProject = null;
  goTo(name);
}));

window.addEventListener("hashchange", route);
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* ---------- start ---------- */
setLang(detectLang());
route();
