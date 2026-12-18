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
    seeMore: "See more →", open: "Open →", empty: "Coming soon.",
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
    seeMore: "Ver más →", open: "Abrir →", empty: "Próximamente.",
    medium: "Medio", place: "Lugar", team: "Con", note: "Nota",
    exhibited: "Exhibido en", photo: "Fotografía", links: "Enlaces",
    downloadCv: "Descargar CV (PDF) ↓", close: "Cerrar"
  }
};

const PROJECT_CATS = ["individual", "collective", "mediation"];
const ARCHIVE_TYPES = ["publication", "diagram", "notes"];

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
  $(".modal-close").setAttribute("aria-label", t("close"));
  renderNews();
  renderAbout();
  renderProjects();
  renderArchive();
  if (state.modalId) renderModal(state.modalId);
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
  sub.innerHTML = shown.map(c => `<a href="#" data-filter="${c}">${t(c)}</a>`).join(" / ");
  $$("a", sub).forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    onPick(a.dataset.filter);
  }));
}

function countBy(list, key) {
  return list.reduce((acc, x) => ((acc[x[key]] = (acc[x[key]] || 0) + 1), acc), {});
}

function renderProjects() {
  const list = SITE.projects || [];
  renderFilter($("#projects-filter"), $("#projects-sub"), PROJECT_CATS, state.projectFilter, f => {
    state.projectFilter = f; state.openProject = null; renderProjects(); goTo("projects");
  }, countBy(list, "category"));

  const visible = list.filter(p => state.projectFilter === "all" || p.category === state.projectFilter);
  $("#projects-list").innerHTML = visible.length ? visible.map(p => {
    const img = p.images && p.images[0];
    const open = state.openProject === p.id;
    return `
    <article class="entry ${open ? "open" : ""}" data-id="${esc(p.id)}">
      <button class="table-row" aria-expanded="${open}">
        <span class="col-year">${esc(p.year)}</span>
        <span class="col-title">${esc(tx(p.title))}</span>
        <span class="col-meta">+ ${esc(tx(p.keywords))}</span>
      </button>
      <div class="entry-details">
        <div class="entry-grid ${img ? "" : "no-image"}">
          ${img ? `<div class="entry-image"><img src="${esc(img.src)}" alt="${esc(tx(img.alt))}" loading="lazy"></div>` : ""}
          <div class="entry-text">
            <p>${esc(tx(p.short))}</p>
            <a class="see-more" href="#p/${esc(p.id)}">${t("seeMore")}</a>
          </div>
        </div>
      </div>
    </article>`;
  }).join("") : `<p class="empty">${t("empty")}</p>`;

  $$("#projects-list .entry > .table-row").forEach(row => row.addEventListener("click", () => {
    const id = row.parentElement.dataset.id;
    state.openProject = state.openProject === id ? null : id;
    $$("#projects-list .entry").forEach(e => {
      const isOpen = e.dataset.id === state.openProject;
      e.classList.toggle("open", isOpen);
      $(".table-row", e).setAttribute("aria-expanded", isOpen);
    });
  }));
}

function renderArchive() {
  const list = SITE.archive || [];
  renderFilter($("#archive-filter"), $("#archive-sub"), ARCHIVE_TYPES, state.archiveFilter, f => {
    state.archiveFilter = f; state.openArchive = null; renderArchive(); goTo("archive");
  }, countBy(list, "type"));
  const visible = list.filter(a => state.archiveFilter === "all" || a.type === state.archiveFilter);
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

/* ---------- modal ---------- */
// Convierte un enlace de Vimeo o YouTube en un reproductor
function embedUrl(url) {
  let m = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}`;
  m = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
  return "";
}
function renderModal(id) {
  const p = (SITE.projects || []).find(x => x.id === id);
  if (!p) return false;
  const long = tx(p.long);
  const text = long ? long.split(/\n\s*\n/).map(s => `<p>${esc(s)}</p>`).join("") : `<p>${esc(tx(p.short))}</p>`;
  const credits = Object.entries(p.credits || {})
    .filter(([, v]) => tx(v))
    .map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${esc(tx(v))}</dd></div>`).join("");
  const imgs = (p.images || []).map(i => `<figure><img src="${esc(i.src)}" alt="${esc(tx(i.alt))}" loading="lazy">${tx(i.caption) ? `<figcaption>${esc(tx(i.caption))}</figcaption>` : ""}</figure>`).join("");
  const videos = (p.videos || []).map(v => {
    const src = embedUrl(v.url);
    return src ? `<figure class="video"><div class="video-frame"><iframe src="${esc(src)}" title="${esc(tx(v.title) || tx(p.title))}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>${tx(v.title) ? `<figcaption>${esc(tx(v.title))}</figcaption>` : ""}</figure>` : "";
  }).join("");
  const links = (p.links || []).map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(tx(l.label))} ↗</a></li>`).join("");
  const side = credits + (links ? `<div><dt>${t("links")}</dt><dd><ul class="links">${links}</ul></dd></div>` : "");

  $("#modal-content").innerHTML = `
    <p class="modal-year">${esc(p.year)} · ${t(p.category)}</p>
    <h2 id="modal-title">${esc(tx(p.title))}</h2>
    <p class="modal-keywords">+ ${esc(tx(p.keywords))}</p>
    <div class="modal-body ${side ? "" : "no-credits"}">
      <div class="modal-text">${text}</div>
      ${side ? `<dl class="credits">${side}</dl>` : ""}
    </div>
    ${videos || imgs ? `<div class="gallery">${videos}${imgs}</div>` : ""}`;
  return true;
}

function openModal(id) {
  if (!renderModal(id)) return;
  state.modalId = id;
  const m = $("#modal");
  m.hidden = false;
  document.body.classList.add("modal-open");
  $(".modal-content", m).scrollTop = 0;
  $(".modal-close", m).focus();
}

function closeModal(updateHash = true) {
  if ($("#modal").hidden) return;
  $("#modal").hidden = true;
  state.modalId = null;
  document.body.classList.remove("modal-open");
  if (updateHash) history.replaceState(null, "", "#projects");
}

$$("#modal [data-close]").forEach(el => el.addEventListener("click", () => closeModal()));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- sections & routing ---------- */
function openSection(name) {
  $$(".item").forEach(it => it.classList.toggle("active", it.dataset.section === name));
}

function showPanel(name) {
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
    const id = h.slice(2);
    openSection("projects");
    state.openProject = id; renderProjects();
    openModal(id);
    return;
  }
  closeModal(false);
  if (["bio", "cv", "contact", "about"].includes(h)) {
    openSection("about");
    showPanel(h === "about" ? "bio" : h);
  } else if (h === "projects" || h === "archive") {
    openSection(h);
  } else {
    openSection("about"); showPanel("bio");
  }
}

$$(".item-title").forEach(b => b.addEventListener("click", () => {
  const name = b.dataset.open;
  const item = b.closest(".item");
  // al hacer clic en la barra abierta, se cierra y se abre About (como portada)
  if (item.classList.contains("active") && name !== "about") return goTo("about");
  goTo(name === "about" ? "bio" : name);
}));

window.addEventListener("hashchange", route);
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* ---------- start ---------- */
setLang(detectLang());
route();
